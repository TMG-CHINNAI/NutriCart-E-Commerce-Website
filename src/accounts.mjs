export const empty=()=>({users:[],events:[],orders:[]});
const hash=async(password,salt)=>{
 const enc=new TextEncoder();
 const key=await crypto.subtle.importKey("raw",enc.encode(password),"PBKDF2",false,["deriveBits"]);
 const bits=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:enc.encode(salt),iterations:600000},key,256);
 return Array.from(new Uint8Array(bits)).join(".");
};
export async function action(db,op,input,actor,adminPassword){
 const admin="admin@nutricart.test";
 if(!["register","login","order","status","list"].includes(op))throw Error("Unknown operation.");
 const email=String(input.email||"").trim().toLowerCase();
 const name=String(input.name||"").trim();
 const now=new Date().toISOString();
 const fail=m=>{throw Error(m)};
 if(op==="register"||op==="login"){
  if(!/^\S+@\S+\.\S+$/.test(email)||typeof input.password!=="string")fail("Enter a valid email and password.");
  const u=db.users.find(x=>x.email===email);
  if(op==="register"){
   if(u||email===admin)fail("Email already registered. Please sign in.");
   if(!name||input.password.length<8)fail("Enter a name and at least 8 password characters.");
   const salt=crypto.randomUUID();
   db.users.unshift({email,name,created:now,salt,digest:await hash(input.password,salt)});
   return {registered:true};
  }
  if(email===admin?input.password!==adminPassword:!u||await hash(input.password,u.salt)!==u.digest)fail("Incorrect email or password.");
  actor=email;
  db.events.unshift({email,time:now});
 }
 if(!actor)fail("Please log in again.");
 const isAdmin=actor===admin;
 const me=db.users.find(x=>x.email===actor);
 if(op==="order"&&!me)fail("Only customers can place orders.");
 if(op==="status"&&!isAdmin)fail("Administrator access required.");
 if(op==="order"&&me){
  if(!Array.isArray(input.products)||!input.customer||!String(input.customer.name||"").trim()||!String(input.customer.address||"").trim()||!["UPI","Credit / Debit Card","Net Banking","Cash on Delivery"].includes(input.payment))fail("Check delivery and payment details.");
  const products=input.products.map(({id,name,quantity,price})=>{
   if(typeof name!=="string"||!Number.isSafeInteger(quantity)||quantity<1||!Number.isFinite(price)||price<=0)fail("Invalid order.");
   return {id,name,quantity,price};
  });
  if(!products.length||!/^\d{10}$/.test(input.customer.phone))fail("Check delivery details.");
  const {name,phone,address}=input.customer;
  db.orders.unshift({email:actor,customer:{name,phone,address},products,total:products.reduce((n,p)=>n+p.quantity*p.price,0),payment:input.payment,id:"NC"+crypto.randomUUID().slice(0,12).toUpperCase(),date:new Date().toLocaleString("en-IN",{timeZone:"Asia/Kolkata"}),status:"Confirmed"});
 }
 if(op==="status"&&isAdmin){
  if(!["Confirmed","Packed","Shipped","Delivered","Cancelled"].includes(input.status))fail("Invalid order status.");
  const o=db.orders.find(x=>x.id===input.id);if(!o)fail("Order not found.");o.status=input.status;
 }
 return {email:actor,name:me?.name,role:isAdmin?"admin":"user",orders:isAdmin?db.orders:db.orders.filter(o=>o.email===actor),
 users:isAdmin?db.users.map(({name,email,created})=>({name,email,created})):[],events:isAdmin?db.events:[]};
}
