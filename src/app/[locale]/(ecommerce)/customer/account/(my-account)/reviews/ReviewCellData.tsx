import { ReviewAPI } from 'headless-api-wrapper-types'
import React from 'react'

interface Props {
  column: string;
  rowData: ReviewAPI.Review;
}

const ReviewCellData = ({column, rowData} : Props) => {
  if (column === 'product') {
    return ProductCellData(rowData);
  } else if (column === 'reviews') {
    return ReviewColumnData(rowData);
  } else {
    return <div>No Data</div>;
  }
}

const ProductCellData = (rowData: ReviewAPI.Review) => {
  return (
    <div>
      <span>{rowData?.product?.title}</span>
      <p>{rowData?.product?.thumbnail}</p>
    </div>
  );
}

const ReviewColumnData = (rowData: ReviewAPI.Review) => {
  return (
    <div>
      <span>{rowData?.rating}</span>{" Posted On "}<p>{rowData?.createdAt}</p>
      <p>{rowData?.detail}</p>
    </div>
  );
}

export default ReviewCellData
