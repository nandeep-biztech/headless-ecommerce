import React, { useState } from "react";

import { Alert, useAlert } from "headless-ui-components/Utilities/Alert";
import { Rating } from "headless-ui-components/Utilities";
import { ReviewAPI } from "headless-api-wrapper-types";
import { saveProductReview } from "@/actions/productDetails";
import { omit } from "lodash";

interface Props {
	sku: string;
	ratingDetail: ReviewAPI.ReviewAttributes[];
}

const ReviewForm = ({ sku, ratingDetail }: Props) => {
  const { alert, showAlert, clearAlert } = useAlert();
	const [formData, setFormData] = useState({
		sku: sku,
		nickname: "",
		title: "",
		detail: "",
		ratingAttributes: ratingDetail.map((rating) => ({
			id: rating.id,
			valueId: "",
			ratingValue: 0,
		})),
	});

	const ratingConfig = {
		emptySymbol: "fa-solid fa-star text-[#CCCCCC] text-sm me-1",
		fullSymbol: "fa-solid fa-star text-[#F5BF0F] text-sm me-1",
		fractions: 1,
	};

	const handleRatingChange = (ratingId: string, value: number) => {
		setFormData((prevData) => ({
			...prevData,
			ratingAttributes: prevData.ratingAttributes.map((attr) => {
				if (attr.id === ratingId) {
					// Find the corresponding rating detail
					const selectedRatingDetail = ratingDetail.find(
						(rd) => rd.id === ratingId
					);
					// Find the value_id that matches the selected rating value
					const selectedValue = selectedRatingDetail?.values.find(
						(v) => parseInt(v.value) === value
					);

					return {
						...attr,
						ratingValue: value,
						valueId: selectedValue?.valueId || "",
					};
				}
				return attr;
			}),
		}));
	};

	const handleChange = (
		event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		const { name, value } = event.target;
		setFormData((prevData) => ({
			...prevData,
			[name]: value,
		}));
	};

	const handleReviewFormSubmit = async (event: React.FormEvent) => {
		event.preventDefault();

		try {
			const finalFormValue = {
				...formData,
				ratingAttributes: formData.ratingAttributes.map(attr => 
          omit(attr, ['ratingValue'])
        ),
			};
			const response = await saveProductReview(finalFormValue);
			if (response) {
        showAlert(
          response.message,
          "success"
        );
				// Reset form after successful submission
				setFormData((prevData) => ({
					...prevData,
					sku: sku,
					nickname: "",
					title: "",
					detail: "",
					ratingAttributes: ratingDetail.map((rating) => ({
						...rating,
						id: rating.id,
						valueId: "",
						ratingValue: 0,
					})),
				}));
				// You might want to show a success message here
			}
		} catch (error) {
			console.error("Error submitting review:", error);
			// You might want to show an error message here
		}
	};

	return (
		<>
      {alert && (
        <Alert
          message={alert.message}
          type={alert.type}
          onClose={clearAlert}
        />
      )}
			<p className="text-xl 2xl:text-2xl font-semibold mb-6">
				You&apos;re reviewing: <span className="font-normal">{sku}</span>
			</p>
			<p className="md:text-lg font-semibold mb-4">Your Rating</p>
			<div className="w-full md:max-w-60">
				{ratingDetail.map((rating, index) => (
					<div
						key={index}
						className="flex items-center justify-between mb-1.5 last:mb-0"
					>
						<p className="md:text-lg text-lightgray">{rating.name}</p>
						<div className="flex gap-x-1">
							<Rating
								{...ratingConfig}
								initialRating={
									formData.ratingAttributes.find(
										(attr) => attr.id === rating.id
									)?.ratingValue ?? 0
								}
								onChange={(value) => handleRatingChange(rating.id, value)}
							/>
						</div>
					</div>
				))}
			</div>
			<form
				onSubmit={handleReviewFormSubmit}
				className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-7 mt-10 lg:mt-14"
			>
				<div className="col-span-1 md:col-span-1">
					<label className="md:text-lg mb-1.5 block" htmlFor="nickname">
						First Name <sup className="text-error">*</sup>
					</label>
					<input
						type="text"
						name="nickname"
						value={formData.nickname}
						onChange={handleChange}
						className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
					/>
				</div>
				<div className="col-span-1 md:col-span-1">
					<label className="md:text-lg mb-1.5 block" htmlFor="title">
						Summary
					</label>
					<input
						type="text"
						name="title"
						value={formData.title}
						onChange={handleChange}
						className="w-full h-11 md:h-[50px] rounded-full border focus:border-primary outline-none px-4 py-2"
					/>
				</div>
				<div className="col-span-1 md:col-span-2">
					<label className="md:text-lg mb-1.5 block" htmlFor="detail">
						Review <sup className="text-error">*</sup>
					</label>
					<textarea
						name="detail"
						value={formData.detail}
						onChange={handleChange}
						className="w-full h-24 md:h-28 rounded-2xl border focus:border-primary outline-none px-4 py-2"
					/>
				</div>
				<div>
					<button
						title="Proceed To Checkout"
						className="btn btn-primary uppercase w-auto transition-all duration-300 ease-in"
					>
						<span>Submit Review</span>
						<i className="fa-solid fa-chevron-right ms-3 text-sm"></i>
					</button>
				</div>
			</form>
		</>
	);
};

export default ReviewForm;
