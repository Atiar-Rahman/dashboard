import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className=" pt-10">
            {/* Top Footer */}
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

                {/* Services */}
                <div>
                    <h6 className="text-lg font-semibold mb-4">Services</h6>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-primary transition">Branding</a></li>
                        <li><a href="#" className="hover:text-primary transition">Design</a></li>
                        <li><a href="#" className="hover:text-primary transition">Marketing</a></li>
                        <li><a href="#" className="hover:text-primary transition">Advertisement</a></li>
                    </ul>
                </div>

                {/* Company */}
                <div>
                    <h6 className="text-lg font-semibold mb-4">Company</h6>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-primary transition">About Us</a></li>
                        <li><a href="#" className="hover:text-primary transition">Contact</a></li>
                        <li><a href="#" className="hover:text-primary transition">Jobs</a></li>
                        <li><a href="#" className="hover:text-primary transition">Press Kit</a></li>
                    </ul>
                </div>

                {/* Legal */}
                <div>
                    <h6 className="text-lg font-semibold mb-4">Legal</h6>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-primary transition">Terms of Use</a></li>
                        <li><a href="#" className="hover:text-primary transition">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-primary transition">Cookie Policy</a></li>
                    </ul>
                </div>

                {/* Social / Newsletter */}
                <div>
                    <h6 className="text-lg font-semibold mb-4">Follow Us</h6>
                    <div className="flex gap-4 mb-4">
                        <a href="#" className="hover:text-primary transition"><FaFacebookF /></a>
                        <a href="#" className="hover:text-primary transition"><FaTwitter /></a>
                        <a href="#" className="hover:text-primary transition"><FaLinkedinIn /></a>
                        <a href="#" className="hover:text-primary transition"><FaInstagram /></a>
                    </div>
                    <p className="text-sm text-gray-400">
                        Subscribe to our newsletter for latest updates.
                    </p>
                    <form className="mt-2 flex gap-2">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="input input-sm input-bordered w-full"
                        />
                        <button type="submit" className="btn btn-sm btn-primary">Subscribe</button>
                    </form>
                </div>
            </div>

            {/* Bottom Footer */}
            <div className="border border-gray-700 mt-10 py-4">
                <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center text-gray-400 text-sm">
                    <p>© {new Date().getFullYear()} ACME Industries. All rights reserved.</p>
                    <p className="mt-2 sm:mt-0">Made with ❤️ by Your Company</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;