import React from "react";

const ColorSizeSelector = () => {
	return (
		<>
			<div className="flex items-center gap-x-2.5 mb-4 md:mb-7">
				<h4 className="md:text-lg">Color:</h4>
				<div className="flex gap-x-1.5">
					{/* Color options */}
					<label aria-label="Red" className="inline-block relative">
						<input type="radio" name="colors" className="hidden peer" />
						<div className="rounded-full w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center">
							<span className="rounded-full w-9 h-9 min-w-9 bg-red-800 block"></span>
						</div>
						<i className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-white fa-solid fa-check hidden peer-checked:block"></i>
					</label>
					{/* Additional color options can be added here */}
				</div>
			</div>
			<div className="flex items-center gap-x-2.5 mb-4 md:mb-7">
				<h4 className="md:text-lg">Size:</h4>
				<div className="flex gap-x-1.5">
					{/* Size options */}
					<label aria-label="Red" className="inline-block relative">
						<input type="radio" name="sizes" className="hidden peer" />
						<div className="rounded-md w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center peer-checked:bg-cyan-700 *:peer-checked:text-white">
							<span>S</span>
						</div>
					</label>
					{/* Additional size options can be added here */}
				</div>
			</div>
		</>
	);
};

export default ColorSizeSelector;
