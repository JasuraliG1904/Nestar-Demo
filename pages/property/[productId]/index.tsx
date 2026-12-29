import {useRouter} from "next/router";

const PropertyDetail = () => {
  const router = useRouter();
  const { productId } = router.query;

  return <div>PROPERTY DETAIL for {productId}</div>;
};

export default PropertyDetail;
