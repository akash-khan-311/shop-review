import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import type { TReview } from "../types";

type Props = {

  review: TReview | null;
  modalOpen: boolean,
  onUpdate: (updatedReview: TReview) => void;
  onClose: () => void;
}

const EditModal = ({ review, onUpdate, onClose, modalOpen }: Props) => {
  const [shop, setShop] = useState(review?.shop ?? "");
  const [text, setText] = useState(review?.text ?? "");
  const [rating, setRating] = useState(review?.rating ?? 5);

  useEffect(() => {
    setShop(review?.shop ?? "");
    setText(review?.text ?? "");
    setRating(review?.rating ?? 5);
  }, [review]);

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shop.trim() || !text.trim() || !review) return;

    onUpdate({
      ...review,
      shop,
      text,
      rating,
      date: new Date().toLocaleDateString(),
    });

    Swal.fire({
      position: "top-end",
      icon: "success",
      title: "Your work has been saved",
      showConfirmButton: false,
      timer: 1500
    });

  };
  if (!modalOpen || !review) return null;

  return (
    <>

      <div
        className="fixed inset-0 z-50 flex items-center justify-center px-3 md:px-0"
        onClick={onClose}>
        <div className="absolute inset-0  backdrop-blur-md bg-black/10"></div>
        <div className="relative bg-slate-800 rounded-lg p-6 shadow-lg max-w-md w-full z-10 text-white" onClick={(e) => e.stopPropagation()}>
          <h2 className="text-xl font-bold mb-4">Edit Review</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              value={shop}
              onChange={(e) => setShop(e.target.value)}
              className="w-full p-2 border rounded mb-3"
            />
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full p-2 border rounded mb-3"
              rows={3}
            />
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="w-full p-2 border rounded mb-3"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option className="text-black" key={n} value={n}>
                  {n} Star{n > 1 ? "s" : ""}
                </option>
              ))}
            </select>
            <div className="flex justify-between gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 cursor-pointer text-black"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700  cursor-pointer"
              >
                Update
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default EditModal;
