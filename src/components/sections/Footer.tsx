export default function Footer() {
    return (
        <footer className="bg-black text-white py-10 mt-40">
            <div className="container">
                <div className="grid lg:grid-cols-6 gap-10">
                    <div className="col-span-2 border-b pb-5 lg:border-b-0 lg:border-r border-white/30">
                        <h3 className="text-2xl">
                            Helx
                        </h3>
                        <p className="mt-5 pr-3">
                            Helx is a platform that allows you to deploy your self-hosted applications without any restrictions. Scale freely, build endlessly.
                        </p>
                    </div>
                    <div className="lg:border-r border-white/30">
                        <h3 className="text-2xl">Links</h3>
                        <ul className="mt-5">
                            <li>
                                <a href="#">Home</a>
                            </li>
                            <li>
                                <a href="#">About</a>
                            </li>
                            <li>
                                <a href="#">Contact</a>
                            </li>
                        </ul>
                    </div>
                    <div className="lg:border-r border-white/30">
                        <h3 className="text-2xl">Social</h3>
                        <ul className="mt-5">
                            <li>
                                <a href="#">Twitter</a>
                            </li>
                            <li>
                                <a href="#">Facebook</a>
                            </li>
                            <li>
                                <a href="#">Instagram</a>
                            </li>
                        </ul>
                    </div>
                    <div className="lg:border-r border-white/30">
                        <h3 className="text-2xl">Social</h3>
                        <ul className="mt-5">
                            <li>
                                <a href="#">Twitter</a>
                            </li>
                            <li>
                                <a href="#">Facebook</a>
                            </li>
                            <li>
                                <a href="#">Instagram</a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-2xl">Social</h3>
                        <ul className="mt-5">
                            <li>
                                <a href="#">Twitter</a>
                            </li>
                            <li>
                                <a href="#">Facebook</a>
                            </li>
                            <li>
                                <a href="#">Instagram</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/30 my-16">

                </div>

                <div className="mt-10">
                    <p>
                        &copy; {new Date().getFullYear()} Helx. All rights reserved.
                    </p>

                </div>
            </div>
        </footer>
    )
}