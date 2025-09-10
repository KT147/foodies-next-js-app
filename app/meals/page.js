import Link from "next/link";

export default function MealsPage() {
    return (
        <div>
            <h1>Meals</h1>
            <p><Link href="/meals/share">Meals</Link></p>
        </div>
    )
}