"use client"

import { useRouter } from "next/navigation";
import { SyntheticEvent, useState } from "react"

export default function AddProduct() {
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [modal, setModal] = useState(false);
    const [isMutating, setIsMutating] = useState(false);

    const router = useRouter()

    async function handleSubmit(e: SyntheticEvent) {
        e.preventDefault();
        setIsMutating(true);
        await fetch('http://localhost:5000/products', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title: title, price: parseFloat(price) })
        })
        setIsMutating(false);
        setTitle("");
        setPrice("");
        router.refresh();
        setModal(false);
    };

    function handleChange() {
        setModal(!modal);
    }

    return (
        <div>
            <button onClick={handleChange} className="btn">Add New</button>
            <input type="checkbox" onChange={handleChange} checked={modal} className="modal-toggle" />
            <div className="modal">
                <div className="modal-box">
                    <h3 className="font-bold text-lg">Add New Product</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="form-control">
                            <label className="label font-bold">Title</label>
                            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Product Name" className="w-full input input-bordered" />
                        </div>
                        <div className="form-control">
                            <label className="label font-bold">Price</label>
                            <input type="text" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price" className="w-full input input-bordered" />
                        </div>
                        <div className="modal-action">
                            <button type="button" className="btn" onClick={handleChange}>Close</button>
                            {!isMutating ? (
                                <button type="submit" className="btn btn-primary">Save</button>
                            ) : (
                                <button type="button" className="btn loading">Saving...</button>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}