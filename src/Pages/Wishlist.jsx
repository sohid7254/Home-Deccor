import React, { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const Wishlist = () => {
    const [wishlist, setWishlist] = useState([]);
    const [sortOrder, setSortOrder] = useState('none')

    useEffect(() => {
        const savedList = JSON.parse(localStorage.getItem("wishlist"));
        if(savedList) setWishlist(savedList)
    },[])
if (!wishlist.length) return <p>No Data Available</p>
const sortedItem = (() => {
    if (sortOrder === "price-asc") {
        return [...wishlist].sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-desc") {
        return [...wishlist].sort((a, b) => b.price - a.price);
    } else {
        return wishlist;
    }
})()


const handleRemove = (id) => {
    const existingList = JSON.parse(localStorage.getItem("wishlist"))
    let updatedList = existingList.filter(p => p.id !== id)
    // for ui instand update
    setWishlist(updatedList)
    localStorage.setItem("wishlist", JSON.stringify(updatedList));
}
 const totalByCategory = {}
 wishlist.forEach(product => {
    const category = product.category
    totalByCategory[category] = (totalByCategory[category] || 0) + product.price
 })

const chartData = Object.keys(totalByCategory).map(category => ({
    category,
    total: totalByCategory[category]
}))



    return (
        <div className="space-y-6">
            <div className="flex justify-between py-3 items-center">
                <h1 className="text-2xl font-semibold">
                    WishList <span className="text-sm text-gray-400">({sortedItem.length})Products Found.</span>
                </h1>

                <label className="form-control w-full max-w-xs">
                    <select className="select select-bordered" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
                        <option value="none">Sort By Price</option>
                        <option value="price-asc">Low-&gt;High</option>
                        <option value="price-desc">High-&gt;Low</option>
                    </select>
                </label>
            </div>
            <div className="space-y-3">
                {sortedItem.map((p) => (
                    <div className="card card-side bg-base-100 shadow border">
                        <figure>
                            <img className="w-40 h-28 object-cover" src={p.image} alt={p.name} />
                        </figure>
                        <div className="card-body">
                            <h2 className="card-title">{p.name}</h2>
                            <p className="text-base-content/70">{p.category}</p>
                        </div>
                        <div className="pr-4 flex items-center gap-3">
                            <div>${p.price}</div>
                            <button onClick={() => handleRemove(p.id)} className="btn btn-outline">
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Rechart */}

            <div className="space-y-3">
                <h3>Wish List Summery</h3>
                <div className="bg-base-100 border rounded-xl p -4 h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            
                            data={chartData}
                            
                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="category" />
                            <YAxis/>
                            <Tooltip />
                            <Legend />
                            
                            <Bar dataKey="total" stackId="a" fill="#82ca9d" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default Wishlist;