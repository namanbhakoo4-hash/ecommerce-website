import { useEffect, useState } from "react";
import Spinner from "../components/Spinner";
import Product from "../components/Product";

function Mens() {
    const API_URL = "https://fakestoreapi.com/products/category/men's clothing";

    const [loading, setLoading] = useState(false);
    const [products, setProducts] = useState([]);

    async function fetchMensProducts() {
        setLoading(true);
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.log("Error fetching API data: " + error);
            setProducts([]);
        }
        setLoading(false);
    }

    useEffect(() => {
        fetchMensProducts();
    }, []);

    return (
        <div>
            {
                loading ? (
                    <Spinner />
                ) : (
                    products.length > 0 ? (
                        <div className="grid xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-6xl p-2 mx-auto space-y-10 space-x-5 min-h-[80vh]">
                            {products.map((product) => (
                                <Product key={product.id} post={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="flex justify-center items-center">
                            <p>No Data Found</p>
                        </div>
                    )
                )
            }
        </div>
    );
}

export default Mens;
