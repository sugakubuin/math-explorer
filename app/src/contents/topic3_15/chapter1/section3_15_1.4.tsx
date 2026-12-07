import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SoundnessAndCompletenessPropositional() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ここまでに、真理値による帰結 <InlineMath math="\Gamma \models \varphi" /> と、記号操作による証明可能性 <InlineMath math="\Gamma \vdash \varphi" /> という、定義のまったく異なる2つの関係を導入しました。本節では、命題論理ではこの2つが一致することを証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">健全性定理</h2>
            <p className="leading-relaxed">まず、証明できるものは必ず正しい、という向きを確かめます。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (健全性定理)">
                <p>論理式の集合 <InlineMath math="\Gamma" /> と論理式 <InlineMath math="\varphi" /> について、<InlineMath math="\Gamma \vdash \varphi" /> ならば次が成り立つ。</p>
                <BlockMath math="\Gamma \models \varphi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>付値 <InlineMath math="v" /> が <InlineMath math="\Gamma" /> の全要素を真にするとする。形式的証明 <InlineMath math="\alpha_1, \dots, \alpha_n = \varphi" /> の各項が <InlineMath math="v" /> で真であることを、順に示す。<InlineMath math="\alpha_i" /> が公理の場合、(H1)〜(H3) はいずれもトートロジーなので真である。実際、含意が偽になるように値を選ぼうとすると、どの公理でも矛盾が生じる。<InlineMath math="\alpha_i \in \Gamma" /> の場合は仮定により真である。<InlineMath math="\alpha_i" /> が <InlineMath math="\alpha_j" /> と <InlineMath math="\alpha_j \to \alpha_i" /> から得られた場合、この2つは帰納法の仮定により真なので、<InlineMath math="\alpha_i" /> も真である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この結果を具体例で確かめます。</p>

            <ContentBox type="example" title="Example 1.4-1 (証明できないことの示し方)">
                <p><InlineMath math="\vdash p \to q" /> は成り立たない。<InlineMath math="v(p) = \mathrm{T}" />、<InlineMath math="v(q) = \mathrm{F}" /> とする付値で <InlineMath math="p \to q" /> は偽になるので、Theorem 1.4-1 の対偶により証明は存在しない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完全性定理</h2>
            <p className="leading-relaxed">逆向き、すなわち「正しいものはすべて証明できる」ことを示すのは、より深い主張です。方針は、<InlineMath math="\Gamma" /> から <InlineMath math="\varphi" /> が証明できないときに、<InlineMath math="\Gamma" /> を真にして <InlineMath math="\varphi" /> を偽にする付値を作ることです。そのために、矛盾を導かない式の集合を考えます。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (無矛盾性)">
                <p>論理式の集合 <InlineMath math="\Gamma" /> から証明できない論理式があるとき、<InlineMath math="\Gamma" /> は<b>無矛盾（consistent、整合的）</b>であるという。無矛盾でないとき、<b>矛盾する（inconsistent）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-2 (無矛盾な集合と矛盾する集合)">
                <p><InlineMath math="\{p, q\}" /> は無矛盾である。<InlineMath math="p, q" /> を真にする付値で <InlineMath math="\neg p" /> は偽なので、健全性定理により <InlineMath math="\neg p" /> は証明できない。一方 <InlineMath math="\{p, \neg p\}" /> は、Proposition 1.3-1 (1) によりすべての論理式を証明するので、矛盾する。</p>
            </ContentBox>
            <p className="leading-relaxed">証明可能性は、無矛盾性の言葉に言い換えられます。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (証明可能性と無矛盾性)">
                <p>次が成り立つ。</p>
                <p>(1) <InlineMath math="\Gamma \cup \{\neg\varphi\}" /> が矛盾するならば、<InlineMath math="\Gamma \vdash \varphi" /> である。</p>
                <p>(2) <InlineMath math="\Gamma \cup \{\varphi\}" /> が矛盾するならば、<InlineMath math="\Gamma \vdash \neg\varphi" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\theta" /> を公理の一つとする。矛盾する集合はすべての式を証明するので、<InlineMath math="\Gamma \cup \{\neg\varphi\} \vdash \neg\theta" /> である。演繹定理により <InlineMath math="\Gamma \vdash \neg\varphi \to \neg\theta" /> となる。(H3) により <InlineMath math="\Gamma \vdash \theta \to \varphi" /> であり、<InlineMath math="\theta" /> は公理なので <InlineMath math="\Gamma \vdash \varphi" /> を得る。</p>
                <p>(2) Proposition 1.3-1 (2) により <InlineMath math="\{\neg\neg\varphi\} \vdash \varphi" /> である。よって <InlineMath math="\Gamma \cup \{\neg\neg\varphi\}" /> は、<InlineMath math="\Gamma \cup \{\varphi\}" /> が証明する式をすべて証明するので矛盾する。(1) を <InlineMath math="\neg\varphi" /> に適用して <InlineMath math="\Gamma \vdash \neg\varphi" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">無矛盾な集合は、あらゆる論理式について「それ自身か否定か」を決めた状態まで拡大できます。</p>

            <ContentBox type="lemma" title="Lemma 1.4-1 (リンデンバウムの補題)">
                <p><InlineMath math="\Gamma" /> が無矛盾ならば、<InlineMath math="\Gamma" /> を含む無矛盾な集合 <InlineMath math="\Delta" /> で、すべての論理式 <InlineMath math="\varphi" /> について <InlineMath math="\varphi \in \Delta" /> または <InlineMath math="\neg\varphi \in \Delta" /> となるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>論理式は可算個なので <InlineMath math="\varphi_0, \varphi_1, \dots" /> と並べる。<InlineMath math="\Delta_0 = \Gamma" /> とし、<InlineMath math="\Delta_n \cup \{\varphi_n\}" /> が無矛盾ならば <InlineMath math="\Delta_{n+1} = \Delta_n \cup \{\varphi_n\}" />、そうでなければ <InlineMath math="\Delta_{n+1} = \Delta_n \cup \{\neg\varphi_n\}" /> とおく。</p>
                <p>各 <InlineMath math="\Delta_n" /> は無矛盾である。実際、後者の場合は Proposition 1.4-1 (2) により <InlineMath math="\Delta_n \vdash \neg\varphi_n" /> なので、<InlineMath math="\neg\varphi_n" /> を加えても証明できる式は増えない。</p>
                <p><InlineMath math="\displaystyle \Delta = \bigcup_n \Delta_n" /> とする。<InlineMath math="\Delta" /> が矛盾すれば、形式的証明は有限個の仮定しか使わないので、ある <InlineMath math="\Delta_n" /> が矛盾することになる。したがって <InlineMath math="\Delta" /> は無矛盾である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">このような <InlineMath math="\Delta" /> は<b>極大無矛盾集合（maximal consistent set）</b>と呼ばれます。極大無矛盾集合は、それ自体が一つの付値を指定しています。</p>

            <ContentBox type="lemma" title="Lemma 1.4-2 (真理補題)">
                <p><InlineMath math="\Delta" /> を Lemma 1.4-1 の性質をもつ無矛盾な集合とし、命題変数 <InlineMath math="p" /> に対して「<InlineMath math="v(p) = \mathrm{T}" /> となるのは <InlineMath math="p \in \Delta" /> のとき」と定める。このとき、すべての論理式 <InlineMath math="\varphi" /> について次の2条件は同値である。</p>
                <BlockMath math="v(\varphi) = \mathrm{T}, \qquad \varphi \in \Delta" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、<InlineMath math="\Delta \vdash \alpha" /> ならば <InlineMath math="\alpha \in \Delta" /> である。<InlineMath math="\alpha \notin \Delta" /> ならば <InlineMath math="\neg\alpha \in \Delta" /> となり、<InlineMath math="\Delta" /> が矛盾するからである。</p>
                <p>主張を構造的帰納法で示す。命題変数の場合は定義そのものである。<InlineMath math="\varphi = \neg\alpha" /> の場合、<InlineMath math="\Delta" /> は <InlineMath math="\alpha" /> と <InlineMath math="\neg\alpha" /> のちょうど一方を含むので成り立つ。</p>
                <p><InlineMath math="\varphi = \alpha \to \beta" /> の場合、帰納法の仮定により、示すべきことは「<InlineMath math="\alpha \to \beta \in \Delta" /> となるのは、<InlineMath math="\alpha \notin \Delta" /> または <InlineMath math="\beta \in \Delta" /> のとき」である。<InlineMath math="\alpha \to \beta \in \Delta" /> かつ <InlineMath math="\alpha \in \Delta" /> ならば、MP により <InlineMath math="\beta \in \Delta" /> である。逆に <InlineMath math="\alpha \notin \Delta" /> ならば <InlineMath math="\neg\alpha \in \Delta" /> であり、爆発律から <InlineMath math="\alpha \to \beta \in \Delta" /> となる。<InlineMath math="\beta \in \Delta" /> ならば、(H1) から <InlineMath math="\alpha \to \beta \in \Delta" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これで完全性定理の準備が整いました。</p>

            <ContentBox type="theorem" title="Theorem 1.4-2 (命題論理の完全性定理)">
                <p>論理式の集合 <InlineMath math="\Gamma" /> と論理式 <InlineMath math="\varphi" /> について、<InlineMath math="\Gamma \models \varphi" /> ならば次が成り立つ。</p>
                <BlockMath math="\Gamma \vdash \varphi" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>対偶を示す。<InlineMath math="\Gamma \vdash \varphi" /> でないとすると、Proposition 1.4-1 (1) により <InlineMath math="\Gamma \cup \{\neg\varphi\}" /> は無矛盾である。Lemma 1.4-1 でこれを極大無矛盾集合 <InlineMath math="\Delta" /> に拡大し、Lemma 1.4-2 の付値 <InlineMath math="v" /> をとる。<InlineMath math="v" /> は <InlineMath math="\Delta" /> の全要素を真にする。よって <InlineMath math="\Gamma" /> の全要素は真で、<InlineMath math="\neg\varphi" /> も真、すなわち <InlineMath math="\varphi" /> は偽である。したがって <InlineMath math="\Gamma \models \varphi" /> は成り立たない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な場合で、結果の使い方を見ておきます。</p>

            <ContentBox type="example" title="Example 1.4-3 (排中律)">
                <p><InlineMath math="p \lor \neg p" /> は、略記を戻すと <InlineMath math="\neg p \to \neg p" /> であり、Example 1.3-2 により直接証明できる。より複雑なトートロジー、たとえば <InlineMath math="((p \to q) \to p) \to p" />（パースの法則）も、真理表で恒真性を確かめれば、Theorem 1.4-2 により形式的証明の存在がわかる。</p>
            </ContentBox>
            <p className="leading-relaxed">健全性と完全性を合わせると、意味の側の性質を、証明の有限性から引き出せます。</p>

            <ContentBox type="corollary" title="Corollary 1.4-1 (命題論理のコンパクト性定理)">
                <p>論理式の集合 <InlineMath math="\Gamma" /> の任意の有限部分集合が充足可能ならば、<InlineMath math="\Gamma" /> 全体を同時に真にする付値が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>対偶を示す。<InlineMath math="\Gamma" /> 全体を真にする付値がないとする。このとき、どんな <InlineMath math="\varphi" /> についても <InlineMath math="\Gamma \models \varphi" /> なので、完全性定理により <InlineMath math="\Gamma" /> は矛盾する。特に <InlineMath math="\Gamma \vdash \neg(p \to p)" /> である。この証明が使う仮定は有限部分集合 <InlineMath math="\Gamma_0" /> に含まれる。健全性定理により <InlineMath math="\Gamma_0 \models \neg(p \to p)" /> であり、右辺は恒偽なので、<InlineMath math="\Gamma_0" /> は充足可能でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">コンパクト性定理の述語論理版は §5.3 で扱い、数学のさまざまな場面に応用します。</p>

            <ContentBox type="remark" title="証明の方法はそのまま述語論理へ">
                <p>本節の「無矛盾な集合を極大無矛盾集合に拡大し、そこからモデルを読み取る」という方法は、ヘンキン（L. Henkin）によるものです。述語論理では、真偽を決めるのに付値だけでは足りず、対象の集まりそのものを作る必要があります。§5.2 では、この方法に「存在する」と主張された対象の名前を付け加える工夫を組み合わせます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>健全性定理：<InlineMath math="\Gamma \vdash \varphi" /> ならば <InlineMath math="\Gamma \models \varphi" /> である。</li>
                    <li>無矛盾な集合は、極大無矛盾集合に拡大でき、それは一つの付値を定める。</li>
                    <li>完全性定理：<InlineMath math="\Gamma \models \varphi" /> ならば <InlineMath math="\Gamma \vdash \varphi" /> である。</li>
                    <li>系として、命題論理のコンパクト性定理が得られる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
