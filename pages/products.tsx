// import { cache } from "react";
import AddProduct from "./addProduct";
import DeleteProduct from "./deleteProduct";
import UpdateProduct from "./updateProduct";

type Product = {
    id: number;
    title: string;
    price: number;
}

interface Props {
    products: Product[];
}

export async function getServerSideProps() {
    const res = await fetch('http://localhost:5000/products',
        // { cache: 'no-store' }
        // { next: { revalidate: 10 } }
    );
    const products: Product[] = await res.json();
    return { props: { products } };
}

export default function ProductList({ products }: Props) {
    return (
        <div className="py-10 px-10">
            <div className="py-2">
                <AddProduct />            
            </div>
            <table className="table w-full">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Product Name</th>
                        <th>Price</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product, index) => (
                        <tr key={product.id}>
                            <td>{index + 1}</td>
                            <td>{product.title}</td>
                            <td>{product.price}</td>
                            <td className="flex gap-0.5">
                                <UpdateProduct {...product} />
                                <DeleteProduct {...product} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}