"use client"

import { useRouter } from "next/navigation";
import { ReactNode, useState } from "react"

interface Product {
    title: ReactNode;
    id: number;
    // add other product fields here if needed
}

export default function DeleteProduct(product: Product) {
    const [modal, setModal] = useState(false);
    const [isMutating, setIsMutating] = useState(false);

    const router = useRouter()

    async function handleDelete(productId: number) {
        setIsMutating(true);
        await fetch(`http://localhost:5000/products/${productId}`, {
            method: 'DELETE',
        });
        setIsMutating(false);
        router.refresh();
        setModal(false);
    };

    function handleChange() {
        setModal(!modal);
    }

    return (
        <div>
            <button onClick={handleChange} className="btn btn-error btn-sm">Delete</button>
            <input type="checkbox" onChange={handleChange} checked={modal} className="modal-toggle" />
            <div className="modal">
                <div className="modal-box">
                    <h3 className="font-bold text-lg">Are you sure to delete {product.title}?</h3>
                    <div className="modal-action">
                        <button type="button" className="btn btn-error" onClick={handleChange}>Close</button>
                        {!isMutating ? (
                            <button type="submit" onClick={() => handleDelete(product.id)} className="btn btn-primary">Delete</button>
                        ) : (
                            <button type="button" className="btn loading">Deleting...</button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}