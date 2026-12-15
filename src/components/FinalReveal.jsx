
import { Heart, MessageCircle } from "lucide-react";
import personalization from "../data/personalization";

function FinalReveal() {
    return (
        <section className="story-screen">
            <div className="story-content">
                <span className="chapter-subtitle">
                    UNE NOUVELLE HISTOIRE
                </span>

                <Heart className="question-heart" size={38} />

                <h1>Alors, enchanté !</h1>


                <p className="story-text">
                    Parce qu'au fond, une déclaration comme celle-ci
                    ne pouvait être adressée à n'importe qui.
                    Et cette personne, c'est toi...
                </p>

                <h2 className="revealed-name">
                    {personalization.authorName}
                </h2>

                <p className="story-text">
                    Merci d'avoir pris le temps de découvrir
                    ces quelques mots. Peut-être que ceci
                    est le début d'une belle connaissance.
                </p>

                <p className="story-text">
                    Fais une publication avec "Me Too!!" et je repondrais de même
                    en commentaire.
                </p>

                {personalization.contactUrl && (
                    <a
                        className="contact-button"
                        href={personalization.contactUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <MessageCircle size={18} />
                        Faire connaissance
                    </a>
                )}
            </div>
        </section>
    );
}

export default FinalReveal;
