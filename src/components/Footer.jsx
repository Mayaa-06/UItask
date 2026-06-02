function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-16">

      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-10">

          <div>
            <h2 className="text-2xl font-bold">
              Logo
            </h2>

            <p className="mt-4 text-slate-400">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">
              Company
            </h3>

            <ul className="space-y-2 text-slate-400">
              <li>About</li>
              <li>Services</li>
              <li>Blog</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">
              Resources
            </h3>

            <ul className="space-y-2 text-slate-400">
              <li>Help Center</li>
              <li>Privacy</li>
              <li>Terms</li>
              <li>Support</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">
              Follow Us
            </h3>

            <ul className="space-y-2 text-slate-400">
              <li>Facebook</li>
              <li>Instagram</li>
              <li>LinkedIn</li>
              <li>Twitter</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-12 pt-6 text-center text-slate-500">
          © 2026 All Rights Reserved.
        </div>

      </div>

    </footer>
  );
}

export default Footer;