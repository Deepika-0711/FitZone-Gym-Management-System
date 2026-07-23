import "./MembershipSection.css";

const plans = [
  {
    id: 1,
    name: "Basic",
    price: "₹999",
    duration: "/month",
    features: [
      "Gym Access",
      "Locker Facility",
      "Free Wi-Fi",
      "Basic Equipment",
    ],
  },
  {
    id: 2,
    name: "Premium",
    price: "₹1999",
    duration: "/month",
    features: [
      "Everything in Basic",
      "Personal Trainer",
      "Diet Plan",
      "Group Classes",
    ],
  },
  {
    id: 3,
    name: "Elite",
    price: "₹2999",
    duration: "/month",
    features: [
      "Everything in Premium",
      "24/7 Access",
      "Steam Bath",
      "VIP Support",
    ],
  },
];

function MembershipSection() {
  return (
    <section className="membership">
      <h2>Membership Plans</h2>

      <div className="membership-container">
        {plans.map((plan) => (
          <div className="membership-card" key={plan.id}>
            <h3>{plan.name}</h3>

            <h1>
              {plan.price}
              <span>{plan.duration}</span>
            </h1>

            <ul>
              {plan.features.map((feature, index) => (
                <li key={index}>✔ {feature}</li>
              ))}
            </ul>

            <button>Choose Plan</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MembershipSection;