import EditGiftCard from "@/component/dashboard/gift-card/edit/EditGiftCard";

type Props = {
    params: Promise<{
        id: string;
    }>;
};

export default async function EditClient({ params }: Props) {


    const { id } = await params;


    return (
        <>
            <EditGiftCard id={id} />
        </>
    )
}
