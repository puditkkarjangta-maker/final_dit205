"use client";
import { useEffect, useState } from 'react';

const categories = [
  { value: '', label: 'All categories' },
  { value: 'Land Premium Meats', label: 'Land Premium Meats' },
  { value: 'Seafood Premium', label: 'Seafood Premium' },
];

// รายการเริ่มต้น (ใช้เป็น seed ได้ถ้าต้องการ)
const mockProducts = [
  {
    id: 1,
    name: 'Japanese Wagyu A5 Ribeye',
    description: 'เนื้อวากิว A5 ลายหินอ่อนสวย นุ่มละลายในปาก',
    price: 1999.99,
    stock: 0,
    category: 'Land Premium Meats',
    imgUrl: 'https://wagyushop.com/cdn/shop/products/WS_10oz_112A_Shot_1_800x.png?v=1573751625',
  },
  {
    id: 2,
    name: 'Australian Angus Ribeye',
    description: 'เนื้อแองกัสจากออสเตรเลีย นุ่ม ชุ่มฉ่ำ',
    price: 2999.99,
    stock: 12,
    category: 'Land Premium Meats',
    imgUrl: 'https://www.aussiemeat.hk/cdn/shop/products/BeefRibEyeM1_1000x.jpg?v=1605097092',
  },
  {
    id: 3,
    name: 'US Prime Striploin',
    description: 'เนื้อสันนอกคุณภาพสูงจากอเมริกา',
    price: 249.99,
    stock: 34,
    category: 'Land Premium Meats',
    imgUrl: 'https://wagyushop.com/cdn/shop/products/Angus_Bone_In_Striploin_Product_Shot_1_800x.png?v=1573606968',
  },
  {
    id: 4,
    name: 'Iberico Pork Pluma',
    description: 'เนื้อหมูดำไอบีริโกส่วน Pluma นุ่มหอม ไขมันดี',
    price: 4999.99,
    stock: 21,
    category: 'Land Premium Meats',
    imgUrl: 'https://snakeriverfarms.com/cdn/shop/files/PorkBelly-35830-1.jpg?v=1762197985&width=1920',
  },
    {
    id: 5,
    name: 'Kurobuta Pork Belly',
    description: 'หมูคุโรบูตะสามชั้น ไขมันนุ่มละมุน',
    price: 299.99,
    stock: 21,
    category: 'Land Premium Meats',
    imgUrl: 'https://assets.tops.co.th//KUROBUTA-KurobutaPorkBellySlice200gC-8850653196825-1?$JPEG$',
  },
    {
    id: 6,
    name: 'New Zealand Lamb Rack',
    description: 'ซี่โครงแกะนิวซีแลนด์ กลิ่นหอม เนื้อนุ่ม',
    price: 549.99,
    stock: 21,
    category: 'Land Premium Meats',
    imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0CZaN8a8EFteNkLsn0n8aKKr0cA4Hy5IMag&s',
  },
    {
    id: 7,
    name: 'Norwegian Salmon Fillet',
    description: 'แซลมอนนอร์เวย์เกรดพรีเมียม ไขมันลายสวย',
    price: 649.99,
    stock: 21,
    category: 'Seafood Premium',
    imgUrl: 'https://www.oceansideseafood.com/cdn/shop/files/Norwegian_Salmon.jpg?v=1741552871&width=1024',
  },
    {
    id: 8,
    name: 'Tiger Prawns XL Size',
    description: 'เกุ้งลายเสือขนาดใหญ่ เนื้อเด้งหวาน',
    price: 179.99,
    stock: 21,
    category: 'Seafood Premium',
    imgUrl: 'https://quanshuiwetmarket.com/cdn/shop/products/XXLTigerPrawns.png?v=1641225873',
  },
    {
    id: 9,
    name: 'Hokkaido Scallops',
    description: 'หอยเชลล์ฮอกไกโดตัวใหญ่ เนื้อนุ่มหวาน',
    price: 49.99,
    stock: 21,
    category: 'Seafood Premium',
    imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7jTKg_zgk7xLkXzis70DuD2GodtyxzPIx7A&s',
  },
    {
    id: 10,
    name: 'Dry-aged Beef T-Bone 30 Days',
    description: 'ทีโบนดรายเอจ 30 วัน กลิ่นหอม รสเข้ม',
    price: 14900.99,
    stock: 21,
    category: 'Land Premium Meats',
    imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9ZKxDgLACENNFNgv4YulU3DyYkFXNlOw9Fg&s',
  },
];

function ProductCard({ product, onEdit }) {
  return (
    <div className="rounded-2xl bg-[#232326] relative overflow-hidden shadow-md border border-white/10 flex flex-col w-[260px] min-h-[330px]">
      <div className="bg-[#191919] px-3 pt-2 pb-1 absolute top-0 left-0 z-10 rounded-br-lg"> 
        <span className="text-xs font-semibold text-white/80">{product.category}</span>
      </div>
      <img
        src={product.imgUrl}
        alt={product.name}
        className="h-36 w-full object-cover bg-[#26272b] border-b border-black/20"
      />
      <div className="flex flex-col justify-between flex-1 p-4 ">
        <h4 className="font-bold text-base text-white mb-1">{product.name}</h4>
        <p className="text-sm text-white/70 mb-5 min-h-[36px]">{product.description}</p>
        <div className="flex items-end justify-between mt-auto">
          <div className="font-extrabold text-lg text-[#fff]">
            ฿ {Number(product.price || 0).toFixed(2)}
          </div>
          <button onClick={() => onEdit(product)} className="rounded-md px-3 py-1 bg-[#fafbfc] text-[#191919] font-semibold hover:bg-[#e6e8ea] text-sm">VIEW DETAILS</button>
        </div>
      </div>
    </div>
  );
}

function ProductForm({ open, onClose, onSave, form, setForm, isEdit }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black bg-opacity-60">
      <form
        className="w-[410px] bg-[#19191e] rounded-2xl p-6 flex flex-col gap-4 shadow-lg relative"
        onSubmit={e => {
          e.preventDefault();
          onSave();
        }}
      >
        <h2 className="text-xl font-bold pb-2 text-white">
          {isEdit ? 'แก้ไขสินค้า' : 'เพิ่มสินค้าใหม่'}
        </h2>
        <label className="flex flex-col gap-1 text-white/80">
          ชื่อสินค้า *
          <input className="rounded bg-[#28282e] p-2 text-white" required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
        </label>
        <label className="flex flex-col gap-1 text-white/80">
          รายละเอียดสินค้า
          <textarea className="rounded bg-[#28282e] p-2 text-white min-h-[40px]" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
        </label>
        <div className="flex gap-2">
          <label className="flex flex-col text-white/80 flex-1">ราคา (บาท) *
            <input
              type="number"
              min="0"
              step="0.01"
              className="rounded bg-[#28282e] p-2 text-white"
              required
              value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
            />
          </label>
          <label className="flex flex-col text-white/80 flex-1">จำนวนคงเหลือ
            <input
              type="number"
              min="0"
              
              className="w-35 rounded bg-[#28282e] p-2 text-white"
              value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))}
            />
          </label>
        </div>
        <label className="flex flex-col gap-1 text-white/80">
          หมวดหมู่
          <select
            className="rounded bg-[#28282e] p-2 text-white"
            value={form.category}
            onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
          >
            <option value="">เลือกหมวดหมู่</option>
            <option value="Land Premium Meats">Land Premium Meats</option>
            <option value="Seafood Premium">Seafood Premium</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-white/80">
          รูปภาพสินค้า URL ระบุภาพ
          <input className="rounded bg-[#28282e] p-2 text-white" value={form.imgUrl} onChange={e => setForm(f => ({ ...f, imgUrl: e.target.value }))} />
          <span className="text-xs text-white/50">แนะนำ: อัปโหลดภาพที่ <a target="_blank" className="underline text-blue-400" href="https://postimages.org/view/your-image-url">Postimages.org</a> แล้วนำลิงก์ URL ตรงนี้</span>
        </label>
        {form.imgUrl && <img src={form.imgUrl} alt="preview" className="h-28 object-cover rounded mt-2 border border-[#222]" />}
        <div className="flex gap-4 justify-end mt-2">
          <button
            type="submit"
            className="rounded px-4 py-2 bg-blue-500 text-white font-semibold hover:bg-blue-600"
          >
            {isEdit ? 'บันทึก' : 'เพิ่มสินค้า'}
          </button>
          <button
            type="button"
            className="rounded px-4 py-2 bg-gray-600 text-white hover:bg-gray-700"
            onClick={onClose}
          >ยกเลิก</button>
        </div>
      </form>
    </div>
  );
}

export default function Home() {
  const [products, setProducts] = useState(mockProducts);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('0');
  const [maxPrice, setMaxPrice] = useState('9999');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', price: '', stock: '', category: '', imgUrl: '' });
  const [editId, setEditId] = useState(null);

  // Filter Logic
  const filteredProducts = products.filter(p => {
    const matchesSearch = search ? p.name?.toLowerCase().includes(search.toLowerCase()) : true;
    const matchesCategory = category ? p.category === category : true;
    const price = parseFloat(p.price);
    const matchesMin = minPrice ? price >= parseFloat(minPrice) : true;
    const matchesMax = maxPrice ? price <= parseFloat(maxPrice) : true;
    return matchesSearch && matchesCategory && matchesMin && matchesMax;
  });

  function openAddModal() {
    setForm({ name: '', description: '', price: '', stock: '', category: '', imgUrl: '' });
    setEditId(null);
    setModalOpen(true);
  }
  function openEditModal(product) {
    setForm({ ...product });
    setEditId(product.id);
    setModalOpen(true);
  }
  function closeModal() {
    setForm({ name: '', description: '', price: '', stock: '', category: '', imgUrl: '' });
    setEditId(null);
    setModalOpen(false);
  }
  function saveProduct() {
    if (editId) {
      setProducts(ps =>
        ps.map(p =>
          p.id === editId
            ? {
                ...p,
                ...form,
                id: editId,
                price: parseFloat(form.price) || 0,
                stock: parseInt(form.stock, 10) || 0,
              }
            : p
        )
      );
    } else {
      const nextId = Math.max(...products.map(p => p.id), 0) + 1;
      setProducts(ps => [
        ...ps,
        { ...form, id: nextId, price: parseFloat(form.price), stock: parseInt(form.stock, 10) || 0 },
      ]);
    }
    closeModal();
  }
  function onFilterSubmit(e) {
    e.preventDefault();
    // Already filtered in render
  }

  return (
    <div className="min-h-screen bg-[#f8fafd]">
      {/* Header/Navbar */}
      <header className="w-full bg-white border-b border-gray-200 flex items-center justify-between px-8 py-3 shadow-sm sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <span className="text-[2rem] mr-2 align-middle">🛒</span>
          <span className="font-extrabold text-3xl text-black">Premium Meat Shop</span>
        </div>
        <div className="flex gap-3">
          <a href="/register" className="px-6 py-2 rounded-xl bg-white border border-gray-200 text-blue-600 font-medium shadow-sm hover:bg-blue-50 focus:bg-blue-100 transition">Register</a>
          <a href="/profile" className="px-6 py-2 rounded-xl bg-white border border-gray-200 text-blue-600 font-medium shadow-sm hover:bg-blue-50 focus:bg-blue-100 transition">Profile</a>
          <a href="/login" className="px-6 py-2 rounded-xl bg-white border border-gray-200 text-blue-600 font-medium shadow-sm hover:bg-blue-50 focus:bg-blue-100 transition">Login</a>
        </div>
      </header>
      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-4 sm:p-10">
        <div className="border border-[#ededee] dark:border-[#232326] rounded-3xl bg-[#ededee] bg-opacity-10 p-8 shadow-md relative mt-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-2xl font-bold text-black dark:text-red mb-1">จัดการสินค้า</h1>
              <span className="text-sm text-black/70 dark:text-red/50">รวมรายการสินค้า</span>
            </div>
            <button
              onClick={openAddModal}
              className="rounded-md bg-white dark:bg-[#212427] px-4 py-2 font-semibold shadow border hover:bg-[#efeef9] dark:hover:bg-[#333] text-base"
            >
              + เพิ่มสินค้าใหม่
            </button>
          </div>
          {/* Search & Filter Section */}
          <form
            className="flex flex-col gap-2 w-full items-center"
            onSubmit={onFilterSubmit}
          >
            <div className="flex flex-row w-full max-w-xs mx-auto gap-3 ">
              <select
                className="rounded-lg px-4 py-2 w-full bg-[#232326] border border-[#232326] text-white focus:ring-2 focus:ring-blue-500"
                value={category}
                onChange={e => setCategory(e.target.value)}
              >
                {categories.map(c => (
                  <option value={c.value} key={c.value}>{c.label}</option>
                ))}
              </select>
            </div>
          </form>
        </div>
        {/* Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-10">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onEdit={openEditModal} />
          ))}
        </div>
      </div>
      {/* Modal Form */}
      <ProductForm
        open={modalOpen}
        onClose={closeModal}
        onSave={saveProduct}
        form={form}
        setForm={setForm}
        isEdit={!!editId}
      />
    </div>
  );
}
