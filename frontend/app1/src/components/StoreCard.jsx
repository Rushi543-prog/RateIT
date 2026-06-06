export default function StoreCard({
    store,
    onRate
}) {

    return (

        <div className="card shadow-sm mb-3">

            <div className="card-body">

                <h5 className="card-title">
                    {store.name}
                </h5>

                <p>
                    {store.address}
                </p>

                <p>
                    Average Rating:
                    <strong>
                        {" "}
                        {Number(
                            store.average_rating || 0
                        ).toFixed(1)}
                    </strong>
                </p>

                {onRate && (

                    <button
                        className="btn btn-success"
                        onClick={() =>
                            onRate(store)
                        }
                    >
                        Rate Store
                    </button>

                )}

            </div>

        </div>

    );
}