"use client"

import { Navbar } from "@/components/navbar";
import Footer from "@/components/sections/Footer";
import { useEffect, useState } from "react";

export default function RefundPolicy() {
    const [html, setHtml] = useState<string>("");

    useEffect(() => {
        fetch("/refund-policy/30-03-25.html")
            .then(response => response.text())
            .then(setHtml)
    }, [])

    return (
        <main className="container">
            <div className="bg-white p-10 max-w-3xl mx-auto rounded-lg shadow-lg my-10 text-black">
                <div dangerouslySetInnerHTML={{ __html: html }} />
            </div>
        </main>
    )
}