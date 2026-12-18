import {localAction as api, DATA_KEY} from "./local-store.mjs";
import React, { useEffect, useMemo, useState, useRef } from "react";

const initialProducts = [
  {
    "id": 1,
    "name": "Optimum Nutrition Whey Protein",
    "brand": "Optimum Nutrition",
    "category": "Whey Protein",
    "price": 2999,
    "oldPrice": 3499,
    "rating": 4.2,
    "image": "/images/products/product-1.jpg",
    "second": "/images/products/view-1.jpg",
    "description": "Optimum Nutrition Whey Protein product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 2,
    "name": "MuscleBlaze Whey Protein",
    "brand": "MuscleBlaze",
    "category": "Whey Protein",
    "price": 3174,
    "oldPrice": 3674,
    "rating": 4.3,
    "image": "/images/products/product-2.jpg",
    "second": "/images/products/view-2.jpg",
    "description": "MuscleBlaze Whey Protein product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 3,
    "name": "Myprotein Whey Protein",
    "brand": "Myprotein",
    "category": "Whey Protein",
    "price": 3349,
    "oldPrice": 3849,
    "rating": 4.4,
    "image": "/images/products/product-3.jpg",
    "second": "/images/products/view-3.jpg",
    "description": "Myprotein Whey Protein product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 11,
    "name": "MuscleBlaze Creatine",
    "brand": "MuscleBlaze",
    "category": "Creatine",
    "price": 1499,
    "oldPrice": 1799,
    "rating": 4.3,
    "image": "/images/products/product-11.jpg",
    "second": "/images/products/view-11.jpg",
    "description": "MuscleBlaze Creatine product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 12,
    "name": "Optimum Nutrition Creatine",
    "brand": "Optimum Nutrition",
    "category": "Creatine",
    "price": 1674,
    "oldPrice": 1974,
    "rating": 4.4,
    "image": "/images/products/product-12.jpg",
    "second": "/images/products/view-12.jpg",
    "description": "Optimum Nutrition Creatine product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 13,
    "name": "Myprotein Creatine",
    "brand": "Myprotein",
    "category": "Creatine",
    "price": 1849,
    "oldPrice": 2149,
    "rating": 4.5,
    "image": "/images/products/product-13.jpg",
    "second": "/images/products/view-13.jpg",
    "description": "Myprotein Creatine product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 21,
    "name": "TrueBasics Fish Oil",
    "brand": "TrueBasics",
    "category": "Fish Oil",
    "price": 899,
    "oldPrice": 1199,
    "rating": 4.4,
    "image": "/images/products/product-21.jpg",
    "second": "/images/products/view-21.jpg",
    "description": "TrueBasics Fish Oil product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 22,
    "name": "HK Vitals Fish Oil",
    "brand": "HK Vitals",
    "category": "Fish Oil",
    "price": 1074,
    "oldPrice": 1374,
    "rating": 4.5,
    "image": "/images/products/product-22.jpg",
    "second": "/images/products/view-22.jpg",
    "description": "HK Vitals Fish Oil product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 23,
    "name": "MuscleBlaze Fish Oil",
    "brand": "MuscleBlaze",
    "category": "Fish Oil",
    "price": 1249,
    "oldPrice": 1549,
    "rating": 4.6,
    "image": "/images/products/product-23.jpg",
    "second": "/images/products/view-23.jpg",
    "description": "MuscleBlaze Fish Oil product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 31,
    "name": "Centrum Vitamins",
    "brand": "Centrum",
    "category": "Vitamins",
    "price": 699,
    "oldPrice": 899,
    "rating": 4.5,
    "image": "/images/products/product-31.jpg",
    "second": "/images/products/view-31.jpg",
    "description": "Centrum Vitamins product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 32,
    "name": "HealthKart Vitamins",
    "brand": "HealthKart",
    "category": "Vitamins",
    "price": 874,
    "oldPrice": 1074,
    "rating": 4.6,
    "image": "/images/products/product-32.jpg",
    "second": "/images/products/view-32.jpg",
    "description": "HealthKart Vitamins product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 33,
    "name": "HK Vitals Vitamins",
    "brand": "HK Vitals",
    "category": "Vitamins",
    "price": 1049,
    "oldPrice": 1249,
    "rating": 4.7,
    "image": "/images/products/product-33.jpg",
    "second": "/images/products/view-33.jpg",
    "description": "HK Vitals Vitamins product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 41,
    "name": "MuscleBlaze Pre Workout",
    "brand": "MuscleBlaze",
    "category": "Pre Workout",
    "price": 1299,
    "oldPrice": 1599,
    "rating": 4.6,
    "image": "/images/products/product-41.jpg",
    "second": "/images/products/view-41.jpg",
    "description": "MuscleBlaze Pre Workout product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 42,
    "name": "GNC Pre Workout",
    "brand": "GNC",
    "category": "Pre Workout",
    "price": 1474,
    "oldPrice": 1774,
    "rating": 4.7,
    "image": "/images/products/product-42.jpg",
    "second": "/images/products/view-42.jpg",
    "description": "GNC Pre Workout product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 43,
    "name": "Myprotein Pre Workout",
    "brand": "Myprotein",
    "category": "Pre Workout",
    "price": 1649,
    "oldPrice": 1949,
    "rating": 4.8,
    "image": "/images/products/product-43.jpg",
    "second": "/images/products/view-43.jpg",
    "description": "Myprotein Pre Workout product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 51,
    "name": "Optimum Nutrition Mass Gainer",
    "brand": "Optimum Nutrition",
    "category": "Mass Gainer",
    "price": 2299,
    "oldPrice": 2799,
    "rating": 4.7,
    "image": "/images/products/product-51.jpg",
    "second": "/images/products/view-51.jpg",
    "description": "Optimum Nutrition Mass Gainer product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 52,
    "name": "MuscleBlaze Mass Gainer",
    "brand": "MuscleBlaze",
    "category": "Mass Gainer",
    "price": 2474,
    "oldPrice": 2974,
    "rating": 4.8,
    "image": "/images/products/product-52.jpg",
    "second": "/images/products/view-52.jpg",
    "description": "MuscleBlaze Mass Gainer product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 53,
    "name": "BigMuscles Mass Gainer",
    "brand": "BigMuscles",
    "category": "Mass Gainer",
    "price": 2649,
    "oldPrice": 3149,
    "rating": 4.2,
    "image": "/images/products/product-53.jpg",
    "second": "/images/products/view-53.jpg",
    "description": "BigMuscles Mass Gainer product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  }
];
const categories = ["All Categories", "Whey Protein", "Creatine", "Fish Oil", "Vitamins", "Pre Workout", "Mass Gainer"];
const readStore = (key, fallback) => {
  try { const saved = localStorage.getItem(key); return saved ? JSON.parse(saved) : fallback; }
  catch { return fallback; }
};

function Gallery({product}) {
  const [index,select]=useState(0);
  const images=[product.image,product.second].filter(Boolean);
  return <div className="gallery"><img src={images[Math.min(index,images.length-1)]} alt={product.name+" view "+(index+1)}/>
    <div className="views">{images.map((url,i)=><button key={i} aria-label={"View image "+(i+1)} aria-pressed={index===i} onClick={()=>select(i)}><img src={url} alt=""/></button>)}</div>
  </div>;
}

function BrandPair({items}) {
  const pair=items.flatMap(p=>[p.image,p.second]).filter(Boolean);
  return <div className="views">{[...new Set(pair)].slice(0,2).map((url,i)=><img key={i} src={url} alt={items[0].brand+" view "+(i+1)}/>)}</div>;
}

export default function App() {
  const [products, setProducts] = useState(() => {
    const saved = readStore("nutricart_products", initialProducts);
    // Refresh starter catalogue images even when an older version is already in localStorage.
    return Array.isArray(saved) ? saved.map(product => {
      const starter = initialProducts.find(item => item.id === product.id);
      return starter ? {...starter,...product,second:product.customImage ? product.second : starter.second,image:product.customImage ? product.image : starter.image} : product;
    }) : initialProducts;
  });
  const [cart, setCart] = useState(() => {const saved=readStore("nutricart_cart", []);return Array.isArray(saved)?saved:[];});
  const [orders,setOrders]=useState([]);
  const [register,setRegister]=useState(false);
  const [account,setAccount]=useState(null);
  const [pending,setPending]=useState(false);
  const [resume,setResume]=useState(false);
  const [problem,setProblem]=useState("");
  useEffect(()=>{
    if(!account)return;
    let live=true;
    const refresh=()=>api("list").then(data=>{if(live){setOrders(data.orders);setAccount(data)}}).catch(err=>{
      if(live&&err.status===401){setAccount(null);setOrders([]);setActiveRole("");setPage("login");setProblem("Please log in again.");}
    });
    const onStorage=e=>{if(e.key===DATA_KEY||e.key===null)refresh();};
    const timer=setInterval(refresh,5000);
    window.addEventListener("storage",onStorage);
    return ()=>{live=false;clearInterval(timer);window.removeEventListener("storage",onStorage)};
  },[account?.email]);
  const [profile,setProfile]=useState({});
  const [page, setPage] = useState("home");
  const [busy,setBusy] = useState(0);
  const [activeRole, setActiveRole] = useState("");
  const [loginForm, setLoginForm] = useState({email:"",password:""});
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [brandFilter, setBrandFilter] = useState("All Brands");
  const [sort, setSort] = useState("popular");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [notice, setNotice] = useState("");
  const noticeTimer=useRef(null);
  function flash(message) {clearTimeout(noticeTimer.current);setNotice(message);noticeTimer.current=setTimeout(()=>setNotice(""),3200);}
  useEffect(()=>()=>clearTimeout(noticeTimer.current),[]);
  const [editingId, setEditingId] = useState(null);
  const emptyForm = {name:"",brand:"",category:"Whey Protein",price:"",oldPrice:"",image:"",second:"",description:"",rating:4.5};
  const [form, setForm] = useState(emptyForm);
  const [customer, setCustomer] = useState({name:"",phone:"",address:""});
  const [payment, setPayment] = useState("UPI");

  useEffect(() => {try{localStorage.setItem("nutricart_products", JSON.stringify(products));}catch{flash("Catalogue could not be saved to browser storage.");}}, [products]);
  useEffect(() => {try{localStorage.setItem("nutricart_cart", JSON.stringify(cart));}catch{flash("Cart could not be saved to browser storage.");}}, [cart]);
  useEffect(()=>{if(brandFilter!=="All Brands"&&!products.some(p=>p.brand===brandFilter))setBrandFilter("All Brands");},[products,brandFilter]);
  useEffect(()=>{setCart(old=>old.flatMap(item=>{const current=products.find(p=>p.id===item.id);return current?[{...current,quantity:item.quantity}]:[];}));},[products]);



  const money = n => "₹" + Number(n || 0).toLocaleString("en-IN");
  const cartCount = cart.reduce((s,p) => s + p.quantity, 0);
  const total = cart.reduce((s,p) => s + p.price*p.quantity, 0);
  const brands = ["All Brands", ...new Set(products.map(p => p.brand).filter(Boolean))];
  const filtered = useMemo(() => products.filter(p =>
    (p.name+" "+(p.brand||"")+" "+p.category).toLowerCase().includes(search.toLowerCase()) &&
    (category === "All Categories" || p.category === category) &&
    (brandFilter === "All Brands" || p.brand === brandFilter)
  ).sort((a,b) => sort==="low" ? a.price-b.price : sort==="high" ? b.price-a.price : b.rating-a.rating), [products,search,category,brandFilter,sort]);

  function navigate(next) {
    if(next==="admin"&&activeRole!=="admin")next="login";
    if(next==="user"&&activeRole!=="user")next="login";
    if(next==="login"&&activeRole)next=activeRole==="admin"?"admin":"user";
    if(next==="checkout"&&activeRole!=="user"){
      if(activeRole==="admin")return flash("Sign in as a customer to order");
      setResume(true);next="login";
    }
    if(next!=="login")setResume(false); setPage(next); window.scrollTo({top:0,behavior:"smooth"}); }
  async function handleLogin(e){
    e.preventDefault();if(pending)return;setProblem("");setPending(true);
    try{
      const data=await api(register?"register":"login",loginForm);
      if(register){
        setRegister(false);setLoginForm({email:loginForm.email,password:""});
        setProblem("Account created. Sign in to continue.");return;
      }
      setLoginForm({email:"",password:""});setAccount(data);setActiveRole(data.role);setOrders(data.orders);
      const info=readStore("profile:"+data.email,{name:data.name||"",email:data.email,phone:"",address:""});
      setProfile(info);setCustomer(info);
      setPage(data.role==="admin"?"admin":resume&&cart.length?"checkout":"user");setResume(false);
      window.scrollTo(0,0);
    }catch(err){setProblem(err.message)}finally{setPending(false)}
  }
  async function logout(){
    await api("logout").catch(()=>{});setAccount(null);setProfile({});setOrders([]);setCart([]);
    setCustomer({name:"",phone:"",address:""});setActiveRole("");setProblem("");setRegister(false);setPage("login");window.scrollTo(0,0);
  }
  function addToCart(product) {
    setCart(old => old.some(x=>x.id===product.id)
      ? old.map(x=>x.id===product.id?{...x,quantity:x.quantity+1}:x)
      : [...old,{...product,quantity:1}]);
    flash(`${product.name} added to your cart`);
  }
  function updateQty(id,delta) { setCart(old=>old.map(x=>x.id===id?{...x,quantity:x.quantity+delta}:x).filter(x=>x.quantity>0)); }
  function saveProduct(e) {
    e.preventDefault();
    if(activeRole!=="admin"||busy)return;
    if(!form.name.trim()||!form.brand.trim()||Number(form.price)<=0||Number(form.oldPrice||form.price)<Number(form.price))return flash("Enter a product name, brand, and MRP at least equal to the selling price.");
    const item = {...form,id:editingId ?? Date.now(),price:Number(form.price),oldPrice:Number(form.oldPrice||form.price),rating:Number(form.rating||4.5),customImage:true,image:form.image||form.second||"/images/nutricart-hero.svg",second:form.image?form.second:""};
    const next=editingId ? products.map(p=>p.id===editingId?item:p) : [item,...products];
    try {localStorage.setItem("nutricart_products",JSON.stringify(next))}
    catch {return flash("Browser storage full. Try smaller images.")}
    setProducts(next);
    setEditingId(null); setForm(emptyForm); flash(editingId ? "Product updated successfully" : "Product added to the store");
  }
  function editProduct(p) { setEditingId(p.id); setForm({...p}); document.getElementById("admin-product-form")?.scrollIntoView({behavior:"smooth"}); }
  function deleteProduct(id) { if(activeRole!=="admin")return; if(window.confirm("Delete this product from NutriCart?")) setProducts(old=>old.filter(p=>p.id!==id)); }
  function handleImage(e,field) {
    const file=e.target.files?.[0]; if(!file) return;
    if(!file.type.startsWith("image/")) { flash("Please choose an image file"); return; }
    if(file.size>2*1024*1024) { flash("Image must be smaller than 2 MB"); return; }
    setBusy(n=>n+1);
    const picture=new Image();
    const url=URL.createObjectURL(file);
    function done(){URL.revokeObjectURL(url);setBusy(n=>n-1)}
    picture.onerror=()=>{done();flash("Cannot open this image")};
    picture.onload=()=>{
      const canvas=document.createElement("canvas");
      const scale=Math.min(1,720/Math.max(picture.width,picture.height));
      canvas.width=Math.max(1,picture.width*scale); canvas.height=Math.max(1,picture.height*scale);
      canvas.getContext("2d").drawImage(picture,0,0,canvas.width,canvas.height);
      const data=canvas.toDataURL("image/webp",.83);
      setForm(old=>({...old,[field]:data}));done();
    };
    picture.src=url;
  }
  async function placeOrder(e) {
    e.preventDefault();
    if(!/^[0-9]{10}$/.test(customer.phone)) { flash("Enter a valid 10-digit phone number"); return; }
    if(activeRole!=="user"||!cart.length) return;
    if(pending)return;
    setPending(true);
    try{
      const result=await api("order",{customer,products:cart.map(({id,name,price,quantity})=>({id,name,price,quantity})),payment});
      setOrders(result.orders);setCart([]);navigate("success");
    }catch(err){flash(err.message)}finally{setPending(false)}
  }
  const productGrid = (items) => <div className="product-grid">{items.map(p=><article className="product-card" key={p.id}>
    <div className="product-image" onClick={()=>{setSelectedProduct(p);navigate("details")}}><img src={p.image} alt={p.name}/><span className="discount-pill">{Math.max(0,Math.round((1-p.price/Math.max(p.oldPrice,1))*100))}% OFF</span></div>
    <div className="product-info"><span className="product-category">{p.category} · {p.brand}</span><h3>{p.name}</h3><p className="rating">⭐ {p.rating} / 5</p><div className="product-price"><b>{money(p.price)}</b><del>{money(p.oldPrice)}</del></div>
    <button className="primary-btn full-btn" onClick={()=>addToCart(p)}>Add to Cart</button><button className="text-btn" onClick={()=>{setSelectedProduct(p);navigate("details")}}>View Details</button></div></article>)}</div>;

  return <div className="app">
    <div className="top-strip">Big savings on your fitness essentials · Shop smart with NutriCart</div>
    <header className="navbar">
      <div className="logo" onClick={()=>navigate("home")}>✚ Nutri<span>Cart</span></div>
      <div className="search-box"><input value={search} placeholder="Search for products, brands and more..." onChange={e=>{setSearch(e.target.value);setPage("shop")}}/><button onClick={()=>navigate("shop")}>⌕</button></div>
      <nav>
        <button onClick={()=>navigate("home")}>Home</button><button onClick={()=>navigate("shop")}>Shop</button>
        <button onClick={()=>navigate(activeRole ? (activeRole === "admin" ? "admin" : "user") : "login")}>{activeRole ? (activeRole === "admin" ? "Admin Dashboard" : "My Account") : "Login"}</button>{activeRole&&<button onClick={logout}>Logout</button>}
        <button className="cart-link" onClick={()=>navigate("cart")}>🛒 Cart ({cartCount})</button>
      </nav>
    </header>

    {page==="login" && <section className="login-page"><div className="login-brand"><div className="login-leaf">✦</div><h1>NutriCart</h1><p>Fuel Your Fitness. Live Healthier.</p></div><form className="login-card" onSubmit={handleLogin}><span className="tag">NUTRICART</span><h2>{register?"Create your account":"Login to your account"}</h2>
      {register&&<><label>Full name</label><input required placeholder="Your full name" value={loginForm.name||""} onChange={e=>setLoginForm({...loginForm,name:e.target.value})}/></>}<label>Email address</label><input type="email" required autoComplete="email" placeholder="Enter your email" value={loginForm.email} onChange={e=>setLoginForm({...loginForm,email:e.target.value})}/><label>Password</label><input type="password" required autoComplete={register?"new-password":"current-password"} placeholder="Enter your password" value={loginForm.password} onChange={e=>setLoginForm({...loginForm,password:e.target.value})}/><button className="primary-btn full-btn" type="submit" disabled={pending}>{pending?"Please wait…":register?"Register":"Login"}</button>
      {problem&&<p role="status">{problem}</p>}
      <button type="button" className="text-btn" disabled={pending} onClick={()=>{setRegister(!register);setProblem("");setLoginForm({email:"",password:""})}}>{register?"Already registered? Login":"New customer? Register"}</button>
      <small className="demo-note">{register?"Use at least 8 characters. Use a demo password.":"Customers and administrators sign in here. Admin demo: admin@nutricart.test (password in README). Use fictional details; records stay in this browser."}</small></form></section>}

    {page==="home" && <>
      <section className="hero"><div className="hero-content"><span className="tag">FITNESS STARTS HERE</span><h1>Power your goals.<br/><span>Choose your nutrition.</span></h1><p>Compare trusted supplement brands, discover your favourites and shop all in one place.</p><button className="primary-btn" onClick={()=>navigate("shop")}>Explore Products →</button><div className="hero-points"><span>✓ Multiple brands</span><span>✓ Easy shopping</span><span>✓ Order tracking</span></div></div><div className="hero-image"><img src="/images/nutricart-hero.svg" alt="Fitness supplements"/></div></section>
      <section className="benefits"><div>🚚 <b>Easy Delivery</b><small>Delivery details at checkout</small></div><div>🏷️ <b>Brand Choices</b><small>Compare multiple brands</small></div><div>🔒 <b>Simple Checkout</b><small>Demo order flow</small></div><div>💬 <b>Customer Account</b><small>Manage your orders</small></div></section>
      <section className="section"><div className="section-heading"><div><h2>Shop by Category</h2><p>Find the right aisle for your fitness routine.</p></div><button onClick={()=>{setCategory("All Categories");navigate("shop")}}>View all →</button></div><div className="category-grid">{categories.slice(1).map((c,i)=><button className="category-card" key={c} onClick={()=>{setCategory(c);setBrandFilter("All Brands");navigate("shop")}}><span className="category-icon">{["💪","⚡","🐟","🌿","🔥","🏋️"][i]}</span><h3>{c}</h3><small>{products.filter(p=>p.category===c).length} products</small></button>)}</div></section>
      <section className="section"><div className="section-heading"><div><h2>Popular picks</h2><p>Explore products across our supplement range.</p></div><button onClick={()=>navigate("shop")}>Shop all →</button></div>{productGrid(products.slice(0,8))}</section>
    </>}

    {page==="shop" && <section className="section shop-layout"><aside className="filters"><h3>Categories</h3>{categories.map(c=><button key={c} className={category===c?"active-filter":""} onClick={()=>setCategory(c)}>{c}</button>)}<h3 className="filter-subtitle">Brands</h3><select value={brandFilter} onChange={e=>setBrandFilter(e.target.value)}>{brands.map(b=><option key={b}>{b}</option>)}</select>{brandFilter!=="All Brands"&&<BrandPair items={products.filter(p=>p.brand===brandFilter)}/>}<button className="clear-filter" onClick={()=>{setCategory("All Categories");setBrandFilter("All Brands");setSearch("")}}>Clear filters</button></aside>
      <div className="shop-products"><div className="section-heading"><div><h2>Explore Supplements</h2><p>{filtered.length} products found</p></div><select value={sort} onChange={e=>setSort(e.target.value)}><option value="popular">Recommended</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option></select></div>{productGrid(filtered)}</div></section>}

    {page==="details" && selectedProduct && <section className="section detail-layout"><Gallery product={selectedProduct}/><div className="detail-info"><span className="tag">{selectedProduct.brand} · {selectedProduct.category}</span><h1>{selectedProduct.name}</h1><p className="rating">⭐ {selectedProduct.rating} / 5</p><h2 className="price">{money(selectedProduct.price)}</h2><del>{money(selectedProduct.oldPrice)}</del><p>{selectedProduct.description}</p><p>Review the product label and seller information before purchase.</p><div className="detail-actions"><button className="primary-btn" onClick={()=>addToCart(selectedProduct)}>Add to Cart</button><button className="secondary-btn" onClick={()=>{if(activeRole==="admin")return flash("Sign in as a customer to order");setCart(old=>old.some(p=>p.id===selectedProduct.id)?old: [...old,{...selectedProduct,quantity:1}]);navigate("checkout")}}>Buy Now</button></div></div></section>}

    {page==="cart" && <section className="section"><h2>My Shopping Cart</h2>{!cart.length?<div className="empty-state"><h2>Your cart is empty</h2><button className="primary-btn" onClick={()=>navigate("shop")}>Start shopping</button></div>:<div className="cart-layout"><div>{cart.map(p=><div className="cart-item" key={p.id}><img src={p.image} alt={p.name}/><div className="cart-item-info"><h3>{p.name}</h3><small>{p.brand}</small><p>{money(p.price)}</p><div className="quantity"><button onClick={()=>updateQty(p.id,-1)}>−</button>{p.quantity}<button onClick={()=>updateQty(p.id,1)}>+</button></div></div><button className="remove-btn" onClick={()=>setCart(old=>old.filter(x=>x.id!==p.id))}>Remove</button></div>)}</div><div className="summary"><h3>Price Details</h3><p>Subtotal <b>{money(total)}</b></p><p>Delivery <b>Free</b></p><hr/><h2>Total: {money(total)}</h2><button className="primary-btn full-btn" onClick={()=>navigate("checkout")}>Proceed to Checkout →</button></div></div>}</section>}

    {page==="checkout" && activeRole==="user" && <section className="section checkout-layout"><form className="checkout-form" onSubmit={placeOrder}><h2>Delivery Details</h2><label>Full Name</label><input required value={customer.name} onChange={e=>setCustomer({...customer,name:e.target.value})}/><label>Phone Number</label><input required maxLength="10" inputMode="numeric" value={customer.phone} onChange={e=>setCustomer({...customer,phone:e.target.value.replace(/\D/g,"").slice(0,10)})}/><label>Delivery Address</label><textarea required value={customer.address} onChange={e=>setCustomer({...customer,address:e.target.value})}/><h2>Payment Method</h2>{["UPI","Credit / Debit Card","Net Banking","Cash on Delivery"].map(m=><label className="payment-option" key={m}><input type="radio" name="payment" checked={payment===m} onChange={()=>setPayment(m)}/>{m}</label>)}<button className="primary-btn full-btn" type="submit" disabled={pending||!cart.length}>Place Demo Order · {money(total)}</button><small className="demo-note">Demo only — no real payment is collected.</small></form><div className="summary"><h2>Order Summary</h2>{cart.map(p=><p key={p.id}>{p.name} × {p.quantity}<b>{money(p.price*p.quantity)}</b></p>)}<hr/><h2>{money(total)}</h2></div></section>}

    {page==="success" && <section className="success-page"><div className="success-icon">✓</div><h1>Order placed successfully!</h1><p>Your NutriCart demo order has been created.</p><button className="primary-btn" onClick={()=>navigate("user")}>View My Account</button><button className="secondary-btn" onClick={()=>navigate("shop")}>Continue shopping</button></section>}

    {page==="user" && activeRole==="user" && account && <section className="section dashboard"><div className="dashboard-heading"><div><span className="tag">CUSTOMER SPACE</span><h1>My Account</h1><p>Manage your details and keep track of your purchases.</p></div><div className="avatar">👤</div></div><div className="dashboard-stats"><div><b>{orders.length}</b><span>Total orders</span></div><div><b>{cartCount}</b><span>Items in cart</span></div><div><b>{money(orders.reduce((s,o)=>s+o.total,0))}</b><span>Total purchased</span></div></div><div className="dashboard-columns"><form className="panel" onSubmit={e=>{e.preventDefault();try{localStorage.setItem("profile:"+account.email,JSON.stringify(profile));setCustomer(profile);flash("Profile saved")}catch{flash("Profile could not be saved to browser storage.")}}}><h2>Personal information</h2><label>Full name</label><input value={profile.name} onChange={e=>setProfile({...profile,name:e.target.value})} placeholder="Your name"/><label>Email</label><input type="email" readOnly value={profile.email} onChange={e=>setProfile({...profile,email:e.target.value})} placeholder="you@example.com"/><label>Phone</label><input value={profile.phone} onChange={e=>setProfile({...profile,phone:e.target.value})} placeholder="Phone number"/><label>Address</label><textarea value={profile.address} onChange={e=>setProfile({...profile,address:e.target.value})} placeholder="Delivery address"/><button className="primary-btn">Save profile</button></form><div className="panel"><div className="section-heading"><h2>Recent orders</h2><span className="tag">ORDER HISTORY</span></div>{!orders.length?<div className="empty-state">Your orders will appear here after checkout.</div>:orders.map(o=><div className="order-card" key={o.id}><div className="order-head"><b>{o.id}</b><span className="order-status">{o.status}</span></div><p>{o.date}</p><p>{o.products.map(x=>`${x.name} × ${x.quantity}`).join(", ")}</p><strong>{money(o.total)}</strong></div>)}</div></div></section>}

    {page==="admin" && activeRole==="admin" && account && <section className="section dashboard"><div className="dashboard-heading"><div><span className="tag">STORE MANAGEMENT</span><h1>Admin Dashboard</h1><p>Manage catalogue items and monitor incoming demo orders.</p></div><div className="avatar">⚙️</div></div><div className="dashboard-stats"><div><b>{products.length}</b><span>Total products</span></div><div><b>{orders.length}</b><span>Orders received</span></div><div><b>{money(orders.reduce((s,o)=>s+o.total,0))}</b><span>Demo sales value</span></div></div>
      <div className="panel admin-form-panel" id="admin-product-form"><h2>{editingId?"Edit product":"Add a new product"}</h2><form className="admin-form" onSubmit={saveProduct}><div><label>Product name</label><input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="e.g. Gold Standard Whey"/></div><div><label>Brand</label><input required value={form.brand} onChange={e=>setForm({...form,brand:e.target.value})} placeholder="Brand name"/></div><div><label>Category</label><select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.slice(1).map(c=><option key={c}>{c}</option>)}</select></div><div><label>Selling price (₹)</label><input required type="number" min="1" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/></div><div><label>MRP (₹)</label><input type="number" min="0" value={form.oldPrice} onChange={e=>setForm({...form,oldPrice:e.target.value})}/></div><div><label>Rating (0–5)</label><input type="number" min="0" max="5" step=".1" value={form.rating} onChange={e=>setForm({...form,rating:e.target.value})}/></div><div className="wide-field"><label>Image URL (optional)</label><input value={form.image?.startsWith("data:")?"":form.image} onChange={e=>setForm({...form,image:e.target.value})} placeholder="Paste an image URL"/></div>{["image","second"].map((field,i)=><div key={field}><label>Upload image {i+1} (max 2 MB)<input type="file" accept="image/*" onChange={e=>{handleImage(e,field);e.target.value=""}}/></label>{form[field]&&<img className="image-preview" src={form[field]} alt={"Preview "+(i+1)}/>}</div>)}<div className="wide-field"><label>Description</label><textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Product description"/></div><div className="wide-field form-actions"><button className="primary-btn" disabled={busy>0}>{editingId?"Save changes":"Add product to store"}</button>{editingId&&<button type="button" className="secondary-btn" onClick={()=>{setEditingId(null);setForm(emptyForm)}}>Cancel edit</button>}</div></form></div>
      <div className="panel"><div className="section-heading"><h2>Manage products</h2><span>{products.length} listings</span></div><div className="admin-list">{products.map(p=><div className="admin-product" key={p.id}><img src={p.image} alt={p.name}/><div className="admin-product-info"><b>{p.name}</b><small>{p.brand} · {p.category}</small><strong>{money(p.price)}</strong></div><button className="secondary-btn small-btn" onClick={()=>editProduct(p)}>Edit</button><button className="remove-btn" onClick={()=>deleteProduct(p.id)}>Delete</button></div>)}</div></div>
      <div className="panel records"><h2>Registered customers ({account.users.length})</h2>
      {account.users.map(u=><div key={u.email}><strong>{u.name}</strong> · {u.email}<br/>Registered {new Date(u.created).toLocaleString()} · {orders.filter(o=>o.email===u.email).length} orders</div>)}
      <h2>Login history</h2>{account.events.map((ev,i)=><div key={i}>{ev.email} · {new Date(ev.time).toLocaleString()}</div>)}</div>
      <div className="panel"><h2>Customer orders</h2>{!orders.length?<p className="muted">No orders yet.</p>:orders.map(o=><div className="order-card" key={o.id}><div className="order-head"><b>{o.id} · {o.customer.name}</b><strong>{money(o.total)}</strong></div><p>{o.email} · {o.customer.phone} · {o.date}</p><p>{o.products.map(x=>`${x.name} × ${x.quantity}`).join(", ")}</p><select value={o.status} onChange={e=>api("status",{id:o.id,status:e.target.value}).then(d=>setOrders(d.orders)).catch(err=>flash(err.message))}><option>Confirmed</option><option>Packed</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option></select></div>)}</div>
    </section>}

    {notice&&<div className="toast">✓ {notice}</div>}
    <footer className="footer"><h2>✚ NutriCart</h2><p>Your Health. Your Fitness. Your NutriCart.</p><p>© 2026 NutriCart · Frontend demo store</p><small>Demo checkout only. No real payments. Demo accounts, products and orders stay in this browser only.</small></footer>
  </div>;
}
