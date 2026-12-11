export default function Welcome({ user, setUser, go }) {
  return (
    <section className="hero section">
      <div className="hero-copy">
        <h1>
          Hi! Please Introduce
          <em> yourself</em>
          <br />
        </h1>
        <p className="lede">
          Allow this platform to identify your academic integrity!
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (user.name && user.identity) go();
          }}
        >
          <label>
            Your first name
            <input
              value={user.name}
              onChange={(e) =>
                setUser({ ...user, name: e.target.value.slice(0, 32) })
              }
              placeholder="Your name"
              required
            />
          </label>
          <label>
            What kind of person do you want to be?
            <textarea
              value={user.identity}
              maxLength="60"
              onChange={(e) =>
                setUser({ ...user, identity: e.target.value.slice(0, 60) })
              }
              placeholder="Someone who keeps learning when it is hard"
              required
            />
          </label>
          <button className="primary">BEGIN</button>
        </form>
      </div>
    </section>
  );
}
