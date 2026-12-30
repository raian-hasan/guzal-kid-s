import EditProductForm from "@/component/dashboard/products/edit/EditProductForm";


type Props = {
    params: Promise<{
        id: string | number;
    }>;
};

export default async function EditProductsClient({ params }: Props) {

    const { id } = await params;



    return (
        <>
            <EditProductForm id={id as string | number} />
        </>
    )
}
