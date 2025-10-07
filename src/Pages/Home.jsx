import React from 'react';
import { Link } from 'react-router';
import ProductCard from '../Components/ProductCard/ProductCard';
import useProducts from '../Hooks/useProducts';
import LoadingSpinner from '../Components/LoadingSpinner/LoadingSpinner';

const Home = () => {
    const {products, loading} = useProducts()
    const featuredProducts = products.slice(0, 6)
    return (
        <>
            <div>
                <div className="flex justify-between py-3 items-center">
                    <h1 className="text-xl font-semibold">Featured Products</h1>
                    <Link to="/products" className="btn btn-outline">
                        See All Products
                    </Link>
                </div>
                {loading ? (
                    <LoadingSpinner />
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </div>
        </>
    );
};

export default Home;