import { useEffect, useState } from "react";
import EditModal from "./components/EditModal";
import ReviewForm from "./components/ReviewForm";
import ReviewList from "./components/ReviewList";
import type { TReview } from "./types";

const Home = () => {
  const [reviews, setReviews] = useState<TReview[]>(() => {
    const stored = localStorage.getItem("reviews");
    return stored ? (JSON.parse(stored) as TReview[]) : [];
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [editReview, setEditReview] = useState<TReview | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  useEffect(() => {
    localStorage.setItem("reviews", JSON.stringify(reviews));
  }, [reviews]);
  // Add a new review handler
  const addReview = (review: TReview) => {
    setReviews([review, ...reviews])
  }

  // Delete review handler 
  const deleteReview = (id: number) => {
    setReviews(reviews.filter((review) => review.id !== id))
  }



  // Handle Edit or update
  const handleEdit = (updatedReview: TReview) => {
    setReviews(reviews.map(r => r.id === updatedReview.id ? updatedReview : r));
    setModalOpen(false);
    setEditReview(null);
  }
  // Open Modal
  const openEditModal = (review: TReview) => {
    setEditReview(review);
    setModalOpen(true);
  };

  // Close modal 
  const closeModal = () => {
    setModalOpen(false);
    setEditReview(null);
  };


  // Filter reviews by search term
  const filteredReviews = reviews.filter((review) => {
    if (!searchTerm.trim()) return true;
    return review.shop.toLowerCase().includes(searchTerm.toLowerCase());
  });
  console.log(filteredReviews)
  return (
    <div className=" min-h-screen px-3 md:px-0">
      <div>
        <div className="mx-auto relative z-50">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 text-center my-10">Online Shop Experience Reviews</h1>
          <div className="max-w-2xl mx-auto">
            <ReviewForm addReview={addReview} />
          </div>

          <div className="container mx-auto">
            <div className="lg:w-1/2 mx-auto p-10 backdrop-blur-sm bg-black/40 shadow-2xl rounded-lg">
              <label className="text-2xl md:text-3xl font-bold text-white text-center block mb-4 md:mb-10" htmlFor="name">Search By Shop Name</label>
              <div className="relative">
                <input className="appearance-none text-white border-2 pl-10 border-gray-300 hover:border-gray-400 transition-colors rounded-md w-full py-2 px-3 leading-tight focus:outline-none focus:ring-purple-600 focus:border-pink-600 focus:shadow-outline" id="name" type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search..." />
                <div className="absolute right-0 inset-y-0 flex items-center">
                  <svg onClick={() => setSearchTerm("")} xmlns="http://www.w3.org/2000/svg" className="-ml-1 mr-3 h-5 w-5 text-pink-600 hover:text-pink-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <div className="absolute left-0 inset-y-0 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 ml-3 text-pink-600 hover:text-pink-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>


            </div>
            {searchTerm.trim() === "" ? <ReviewList reviews={reviews} deleteReview={deleteReview} onEdit={openEditModal} /> : filteredReviews.length > 0 ? (
              <ReviewList reviews={filteredReviews} deleteReview={deleteReview} onEdit={openEditModal} />
            ) : (
              <h2 className="text-center text-white text-2xl md:text-3xl lg:text-4xl font-semibold my-10">
                No reviews found for "{searchTerm}"
              </h2>
            )}

          </div>
        </div>
      </div>
      <EditModal onUpdate={handleEdit} review={editReview} modalOpen={modalOpen} onClose={closeModal} />


    </div>
  );
};

export default Home;