import { memo } from "react";
import usePage from "../lib/usePage";
import { Link } from "react-router-dom";

function Home() {
  const ref = usePage("home");
  return (
    <div ref={ref} data-page="home">
      <section className="r-hero">
        <div className="w r-hg">
          <div>
            <span className="r-ey">Verified causes · Transparent impact</span>
            <h1>
              Every person deserves <em>food, shelter</em> and dignity.
            </h1>
            <p className="r-mu">
              We reach people in need with food, education and a way back to a stable life. Your donation goes straight
              to the cause you choose.
            </p>
            <div className="r-cta">
              <Link to="/campaigns" className="r-btn">
                Donate Now
              </Link>
              <Link to="/#how" className="r-link">
                See how it works →
              </Link>
            </div>
            <div className="r-trust">
              <span>
                <b>12,500+</b>lives impacted
              </span>
              <span>
                <b>80G</b>tax receipt on every gift
              </span>
            </div>
          </div>
          <div className="r-hp">
            <img className="r-arch" src="/images/girls-reading.jpg" alt="Three girls reading a book together" />
            <img className="r-arch2" src="/images/tree-plantation.jpg" alt="Children planting a tree" />
            <svg className="r-badge" viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path id="rbc" d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0"></path>
              </defs>
              <text fontSize="9.5" fill="#6B1D2F" fontFamily="Jost,sans-serif" fontWeight="500">
                <textPath href="#rbc" textLength="258" lengthAdjust="spacing">
                  80G TAX RECEIPT · VERIFIED CAUSES ·{" "}
                </textPath>
              </text>
              <path d="M60 50 L63 57 L70 60 L63 63 L60 70 L57 63 L50 60 L57 57Z" fill="#D9A58E"></path>
            </svg>
          </div>
        </div>
      </section>
      <section className="r-stats">
        <div className="w r-sg">
          <div>
            <b>12,500+</b>
            <span>Lives impacted</span>
          </div>
          <div>
            <b>3.2 lakh+</b>
            <span>Meals served</span>
          </div>
          <div>
            <b>48+</b>
            <span>Campaigns completed</span>
          </div>
          <div>
            <b>260+</b>
            <span>Volunteers</span>
          </div>
        </div>
      </section>
      <section className="r-sec">
        <div className="w">
          <div className="r-sh">
            <span className="r-ey">Featured campaigns</span>
            <h2 className="r-h">
              Urgent needs you can <em>support today</em>
            </h2>
          </div>
          <div className="r-list">
            <article className="r-row">
              <span className="r-no">01</span>
              <img src="/images/grain-hands.jpg" alt="Food and learning for children in need" />
              <div>
                <span className="r-cat">Food</span>
                <h3>Food and learning for children in need</h3>
                <div className="r-line">
                  <i style={{ width: "60%" }}></i>
                </div>
                <p className="r-mu">₹1,80,000 raised of ₹3,00,000 · 214 donors</p>
              </div>
              <Link to="/campaigns" className="r-btn r-sm">
                Donate
              </Link>
            </article>
            <article className="r-row">
              <span className="r-no">02</span>
              <img src="/images/tree-plantation.jpg" alt="Plant a tree with every child in our community" />
              <div>
                <span className="r-cat">Environment</span>
                <h3>Plant a tree with every child in our community</h3>
                <div className="r-line">
                  <i style={{ width: "45%" }}></i>
                </div>
                <p className="r-mu">₹67,500 raised of ₹1,50,000 · 96 donors</p>
              </div>
              <Link to="/campaigns" className="r-btn r-sm">
                Donate
              </Link>
            </article>
            <article className="r-row">
              <span className="r-no">03</span>
              <img src="/images/unity-globe.jpg" alt="Join hands for our community relief fund" />
              <div>
                <span className="r-cat">Disaster relief</span>
                <h3>Join hands for our community relief fund</h3>
                <div className="r-line">
                  <i style={{ width: "55%" }}></i>
                </div>
                <p className="r-mu">₹2,75,000 raised of ₹5,00,000 · 158 donors</p>
              </div>
              <Link to="/campaigns" className="r-btn r-sm">
                Donate
              </Link>
            </article>
          </div>
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Link to="/campaigns" className="r-btn o">
              View all campaigns
            </Link>
          </div>
        </div>
      </section>
      <section className="r-sec r-tint">
        <div className="w">
          <div className="r-sh c">
            <span className="r-ey">Our services</span>
            <h2 className="r-h">
              Where your support <em>goes</em>
            </h2>
          </div>
          <div className="r-srv">
            <div className="r-sv">
              <img src="/images/grain-hands.jpg" alt="Food distribution" />
              <h3>Food distribution</h3>
              <p>Ration kits and fresh meals for families and children who would otherwise go hungry.</p>
            </div>
            <div className="r-sv">
              <img src="/images/outdoor-class.jpg" alt="Education support" />
              <h3>Education support</h3>
              <p>Free daily classes for children who cannot reach or afford a school.</p>
            </div>
            <div className="r-sv">
              <img src="/images/schoolgirls.jpg" alt="Girl child education" />
              <h3>Girl child education</h3>
              <p>Books, uniforms and fees so that girls stay in school and finish their studies.</p>
            </div>
            <div className="r-sv">
              <img src="/images/open-class.jpg" alt="Community learning centres" />
              <h3>Community learning centres</h3>
              <p>Open-air and village classrooms run by trained local volunteers.</p>
            </div>
            <div className="r-sv">
              <img src="/images/women-group.jpg" alt="Women empowerment" />
              <h3>Women empowerment</h3>
              <p>Self-help groups, skill training and savings support that help women earn independently.</p>
            </div>
            <div className="r-sv">
              <img src="/images/tree-plantation.jpg" alt="Tree plantation" />
              <h3>Tree plantation</h3>
              <p>Plantation drives with children that make neighbourhoods greener and healthier.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="r-sec" id="how">
        <div className="w">
          <div className="r-sh c">
            <span className="r-ey">How it works</span>
            <h2 className="r-h">
              Four simple steps to make <em>an impact</em>
            </h2>
          </div>
          <div className="r-steps">
            <div className="r-st">
              <span className="r-n">01</span>
              <h3>Find your cause</h3>
              <p>Browse verified campaigns and pick the one closest to your heart.</p>
            </div>
            <div className="r-st">
              <span className="r-n">02</span>
              <h3>Make your donation</h3>
              <p>Pay securely by UPI, card or net banking and get your 80G receipt.</p>
            </div>
            <div className="r-st">
              <span className="r-n">03</span>
              <h3>We deliver the help</h3>
              <p>Our team takes your support to the people who need it on the ground.</p>
            </div>
            <div className="r-st">
              <span className="r-n">04</span>
              <h3>See your impact</h3>
              <p>Receive photos and updates showing exactly what your donation did.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="r-sec r-tint">
        <div className="w r-abg">
          <div className="r-ai">
            <img
              className="r-a1"
              src="/images/volunteer-reading.jpg"
              alt="Volunteer reading a book with a group of children"
            />
            <img className="r-a2" src="/images/sapling-hands.jpg" alt="Hands holding a young plant" />
          </div>
          <div>
            <span className="r-ey">Who we are</span>
            <h2 className="r-h">
              Built on trust, run with <em>full transparency</em>
            </h2>
            <p className="r-mu" style={{ margin: "20px 0 26px" }}>
              We began as a handful of volunteers serving hot meals on weekends. Today we run food drives, open-air
              classes and women's self-help groups in the neighbourhoods that need them most. We believe giving should
              be simple and honest, so every campaign is verified and every rupee is accounted for.
            </p>
            <div>
              <span className="r-chip">Verified causes</span>
              <span className="r-chip">80G tax benefit</span>
              <span className="r-chip">Live impact updates</span>
              <span className="r-chip">Secure giving</span>
            </div>
            <Link to="/about" className="r-btn" style={{ marginTop: "22px" }}>
              Know more about us
            </Link>
          </div>
        </div>
      </section>
      <section className="r-sec">
        <div className="w">
          <div className="r-sh c">
            <span className="r-ey">Monthly giving</span>
            <h2 className="r-h">
              Become a monthly <em>hero for a child</em>
            </h2>
            <p className="r-mu" style={{ maxWidth: "560px", margin: "16px auto 0" }}>
              A small gift every month lets us plan food and classes in advance. Pick a plan, change or cancel it any
              time.
            </p>
          </div>
          <div className="r-plans">
            <div className="r-plan">
              <em>Supporter</em>
              <b>₹500</b>
              <span className="r-mu" style={{ fontSize: "12.5px", minHeight: "50px" }}>
                Ration support for one child · per month
              </span>
              <Link to="/campaigns" className="r-btn">
                Start giving
              </Link>
            </div>
            <div className="r-plan hot">
              <em>Sustainer · most chosen</em>
              <b>₹1,000</b>
              <span className="r-mu" style={{ fontSize: "12.5px", minHeight: "50px" }}>
                Ration and a school kit for one child · per month
              </span>
              <Link to="/campaigns" className="r-btn">
                Start giving
              </Link>
            </div>
            <div className="r-plan">
              <em>Champion</em>
              <b>₹2,500</b>
              <span className="r-mu" style={{ fontSize: "12.5px", minHeight: "50px" }}>
                Food and classes for a small group · per month
              </span>
              <Link to="/campaigns" className="r-btn">
                Start giving
              </Link>
            </div>
            <div className="r-plan">
              <em>Guardian</em>
              <b>₹5,000</b>
              <span className="r-mu" style={{ fontSize: "12.5px", minHeight: "50px" }}>
                A full month of one open class · per month
              </span>
              <Link to="/campaigns" className="r-btn">
                Start giving
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="r-sec r-tint">
        <div className="w r-dg">
          <div>
            <span className="r-ey">Our donors</span>
            <h2 className="r-h">
              People who made it <em>possible</em> <small className="smp">sample</small>
            </h2>
            <p className="r-mu" style={{ marginTop: "18px" }}>
              <b style={{ color: "#6B1D2F" }}>1,840+</b> donors have given{" "}
              <b style={{ color: "#6B1D2F" }}>₹38.6 lakh</b> so far.
            </p>
          </div>
          <ul className="r-dl">
            <li>
              <span>
                Anonymous donor<small>Food and learning · Today</small>
              </span>
              <i></i>
              <b>₹500</b>
            </li>
            <li>
              <span>
                Priya S.<small>Plant a tree · Yesterday</small>
              </span>
              <i></i>
              <b>₹2,500</b>
            </li>
            <li>
              <span>
                Rahul M.<small>Relief fund · 2 days ago</small>
              </span>
              <i></i>
              <b>₹1,100</b>
            </li>
            <li>
              <span>
                Anonymous donor<small>Open-air classes · 3 days ago</small>
              </span>
              <i></i>
              <b>₹251</b>
            </li>
            <li>
              <span>
                Sunita D.<small>School kits for girls · Last week</small>
              </span>
              <i></i>
              <b>₹5,000</b>
            </li>
          </ul>
        </div>
      </section>
      <section className="r-sec">
        <div className="w">
          <div className="r-sh c">
            <span className="r-ey">Donor stories</span>
            <h2 className="r-h">
              What our donors <em>say</em> <small className="smp">sample</small>
            </h2>
          </div>
          <div className="r-qs">
            <figure className="r-q">
              <span className="r-qm">“</span>
              <blockquote>
                I sponsor a school kit every month. The photos and the receipt reach me on time, every time.
              </blockquote>
              <figcaption>
                <b>Anita R.</b>Jaipur
              </figcaption>
            </figure>
            <figure className="r-q">
              <span className="r-qm">“</span>
              <blockquote>
                We donated on my father's birthday. The team shared pictures from the food drive the same week.
              </blockquote>
              <figcaption>
                <b>Vikram J.</b>Pune
              </figcaption>
            </figure>
            <figure className="r-q">
              <span className="r-qm">“</span>
              <blockquote>
                Small amount, but I can see exactly where it went. That is why I keep giving here.
              </blockquote>
              <figcaption>
                <b>Meera K.</b>Delhi
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="ip-sec ip-tint mb-sec" id="member-plan">
        <div className="w">
          <div className="mb-head">
            <span className="ip-ey">Membership plan</span>
            <h2>Pick a plan and start your journey</h2>
          </div>
          <div className="mb-card">
            <img src="/images/unity-globe.jpg" alt="Hands joined around a globe" />
            <div className="mb-txt">
              <h3>Be a part of change with our membership plans</h3>
              <p>
                When you join as a member, you don't just support us financially. You become a part of our mission to
                bring positive change in society. Your membership helps us run projects, support underprivileged
                communities and continue our efforts for a better tomorrow. Select a plan that suits you and walk with
                us on this journey of hope and impact.
              </p>
              <Link to="/membership" className="ip-btn">
                Explore Plan &nbsp;→
              </Link>
              <span className="mb-no" aria-hidden="true">
                01
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="r-sec" style={{ paddingTop: "0" }}>
        <div className="w">
          <div className="r-nl">
            <h2>Get impact stories and new campaigns in your inbox.</h2>
            <form style={{ flex: "1 1 360px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <label htmlFor="rnl" style={{ position: "absolute", left: "-9999px" }}>
                Email address
              </label>
              <input id="rnl" type="email" placeholder="name@email.com" />
              <button type="button" className="r-btn g" style={{ cursor: "pointer", fontFamily: "inherit" }}>
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default memo(Home);
