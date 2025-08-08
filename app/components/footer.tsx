import Link from "next/link";

const Footer = () => {
  const links = [
    {
      title: "ABOUT",
      links: [
        "How Airbnb works",
        "Newsroom",
        "Investors",
        "Airbnbn Plus",
        "Airbnb Luxe",
      ],
    },
    {
      title: "COMMUNITY",
      links: [
        "Accessbility",
        "This is not a real site",
        "Its a pretty awesome clone",
        "Referrals accepted",
        "Papafam",
      ],
    },
    {
      title: "HOST",
      links: [
        "Accessbility",
        "This is not a real site",
        "Its a pretty awesome clone",
        "Referrals accepted",
        "Papafam",
      ],
    },
    {
      title: "SUPPORT",
      links: [
        "Accessbility",
        "This is not a real site",
        "Its a pretty awesome clone",
        "Referrals accepted",
        "Papafam",
      ],
    },
  ];

  return (
    <footer className="mt-16">
      <div className="gap-y-10 grid grid-cols-1 md:grid-cols-4 bg-gray-100 px-32 py-14 text-gray-600">
        {links.map((link) => (
          <div key={link.title} className="space-y-4 text-gray-800 text-xs">
            <h5 className="font-bold">{link.title}</h5>

            {link.links.map((item) => (
              <Link href="#" key={item} className="block">
                {item}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
