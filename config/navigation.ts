/**
 * @edit-guide
 * Single source of truth for desktop and mobile menu labels, ordering and destinations. Edit both menus here; section implementations live in features/.
 */
export const navigation = [
  { label: "New? Start Here.", href: "/start/" },
  { label: "Next Steps", href: "/next/" },
  { label: "Worship", href: "/worship/" },
  {
    label: "Connect & Grow",
    children: [
      { label: "Starting Point", href: "/starting-point/" },
      { label: "Groups and Classes", href: "/connect/" },
      { label: "Bible Studies", href: "/study/" },
      { label: "Victory Preschool", href: "https://victorypreschool.org/" },
      { label: "Mornings with Mommy", href: "/mwm/" },
      { label: "Youth Group", href: "/youth/" },
      { label: "Online Worship", href: "/worship/" },
      { label: "Sermons", href: "/sermons/" },
    ],
  },
  { label: "Calendar & Events", href: "/calendar/" },
  {
    label: "About",
    children: [
      { label: "What We Believe", href: "/beliefs/" },
      { label: "About Us", href: "/about/" },
      { label: "Our Staff", href: "/staff/" },
      { label: "Contact Us", href: "/contact/" },
    ],
  },
];
