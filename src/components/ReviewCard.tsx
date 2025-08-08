import { MdDelete, MdEditSquare } from "react-icons/md";
import Swal from "sweetalert2";
import type { TReview } from "../types";

type Props = {
  review: TReview,
  deleteReview: (id: number) => void
  onEdit: (review: TReview) => void;
};
const ReviewCard = ({ review, deleteReview, onEdit }: Props) => {


  const handleDelete = (id: number) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteReview(id);
        Swal.fire("Deleted!", "Your review has been deleted.", "success");
      }
    });
  }

  return (
    <div className="backdrop-blur-3xl bg-white/80 p-8 rounded-lg shadow-2xl">
      <div className="flex justify-between items-center mb-2">
        <h2 className="font-bold text-xl text-black">{review.shop}</h2>
        <span className="text-yellow-600 text-2xl">
          {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
        </span>
      </div>

      <p className="text-gray-700 mb-2 italic font-medium break-words whitespace-normal">“{review.text}”</p>
      <div className="mt-10">
        <p className=" text-gray-800 ">Date: {review.date}</p>
        <div className="flex justify-between items-center mt-1">
          <button
            onClick={() => handleDelete(review.id)}
            className="p-2 bg-red-400 hover:bg-red-600 rounded-md text-black cursor-pointer transition-all duration-300"
          >
            <MdDelete className="text-2xl" />
          </button>
          <button
            onClick={() => onEdit(review)}
            className="p-2 bg-green-400 hover:bg-green-600 rounded-md text-black cursor-pointer transition-all duration-300"
          >
            <MdEditSquare className="text-2xl" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;