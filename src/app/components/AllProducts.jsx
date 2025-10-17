import React from 'react'
import { useGetAllProductQuery } from '../service/productData'

function AllProducts() {

    const { data, isError, isLoading } = useGetAllProductQuery();

    //you will get data from here;
    console.log(data,isError,isLoading);
    
    if (isError) {
        return (
            <div>Error</div>
        )
    } if (isLoading) {
        <div>Loading...</div>
    }

    return (
        <div>AllProducts</div>
    )
}

export default AllProducts