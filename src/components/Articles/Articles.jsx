export default function Article({ title, description, price, onClickBy }) {
  return (
    <div className="p-1 border border-gray-300 rounded-lg shadow-sm bg-white m-2 inline-block">
      <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
      <p className="p-4 text-sm text-gray-600">
        <span className="font-bold text-indigo-600">{description}</span>
      </p>
      <p className="text-sm text-gray-600">
        Prix : <span className="font-bold text-indigo-600">{price}</span>
      </p>
      <button onClick={onClickBy}>Acheter</button>
    </div>
  );
}
