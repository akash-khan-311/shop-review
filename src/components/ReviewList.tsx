import type { TReview } from "../types";
import ReviewCard from "./ReviewCard";

type Props = {
  reviews: TReview[];
  deleteReview: (id: number) => void;
  onEdit: (review: TReview) => void;
}
const ReviewList = ({ reviews, deleteReview, onEdit }: Props) => {
  return (
    <div>
      {reviews.length === 0 && <div className="text-center my-10">
        <h2 className="text-white text-center text-2xl md:text-3xl lg:text-4xl font-semibold">No reviews yet</h2>
        <p className="text-gray-200 text-lg md:text-xl">Please add a review</p>
      </div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-10">
        {reviews.map((review) => (
          <ReviewCard onEdit={onEdit} key={review.id} review={review} deleteReview={deleteReview} />
        ))}
      </div>
    </div>
  );
};

export default ReviewList;