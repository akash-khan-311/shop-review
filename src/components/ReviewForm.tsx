import { useForm } from "react-hook-form";
import type { FormData, TReview } from "../types";
import Field from "./Form/Field";

type Props = {
  addReview: (review: TReview) => void;
}

const ReviewForm = ({ addReview }: Props) => {

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      shop: "",
      text: "",
      rating: 0,
    },
  });



  const onSubmit = (data: FormData) => {
    const newReview: TReview = {
      id: Date.now(),
      shop: data.shop.trim(),
      text: data.text.trim(),
      rating: data.rating,
      date: new Date().toLocaleDateString(),
    };
    addReview(newReview);
    reset();
  };
  return (
    <div className=" backdrop-blur-sm bg-black/40 p-4 md:p-10 shadow-2xl rounded-lg mb-6">
      <h2 className="text-white text-2xl md:text-3xl lg:text-4xl font-semibold my-4 text-center">Add a Review</h2>
      <form onSubmit={handleSubmit(onSubmit)} >
        <Field required={true}
          label={"Shop Name"}
          error={errors.shop}
          htmlFor={"shop"}>
          <input
            {...register("shop", { required: "Shop Name is Required" })}
            name="shop"
            type="text"
            id="shop"
            placeholder="Shop Name"
            className={`${errors.shop ? "border-red-400" : "border-white"
              } w-full px-4 py-3 text-white border focus:outline-none rounded-md   placeholder:text-gray-400`}
          />
        </Field>
        <Field label="Review Text" error={errors.text} htmlFor="review" required={true}>
          <textarea
            placeholder="Write your review..."
            {...register("text", { required: "Review Text is Required" })}

            className={`${errors.text ? "border-red-400" : "border-white"
              } w-full px-4 py-3 text-white border focus:outline-none rounded-md   placeholder:text-gray-400`}
            rows={3}
          ></textarea>
        </Field>
        <Field label="Rating" htmlFor="rating" required={true} error={errors.rating}>
          <select
            {...register("rating", {
              required: "Rating is Required",
              valueAsNumber: true,
              validate: value => value > 0 || "Rating is Required",
            })}
            className={`${errors.rating ? "border-red-400" : "border-white"
              } w-full px-4 py-3 text-white border focus:outline-none rounded-md   placeholder:text-white`}
          >
            <option className="text-black" value={0} disabled hidden >Please Select</option>
            {[1, 2, 3, 4, 5].map((num) => (
              <option className="text-black" key={num} value={num}>
                {num} Star{num > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </Field>

        <div className="flex justify-center w-full mt-6 mb-3">
          <button
            type="submit"
            className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700 cursor-pointer w-full transition-colors duration-300"
          >
            Submit Review
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReviewForm;