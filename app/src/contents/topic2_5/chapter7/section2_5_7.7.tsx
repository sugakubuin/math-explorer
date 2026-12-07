import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NetsAndFilters() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">距離空間では、閉包や連続性を点列の収束で言い表せました。一般の位相空間では、点列だけでは足りないことがあります。§7.6 で見たように、逐次コンパクト性はコンパクト性と一致しません。本節では、点列を一般化したネットと、集合の族で収束をとらえるフィルターを学びます。以下、<InlineMath math="X, Y" /> は位相空間とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有向集合とネット</h2>
            <p className="leading-relaxed">点列が役に立たないのは、点の近傍が可算個では測りきれない場合があるからです。そこで、添字の集合を自然数より大きなものに取り替えます。</p>

            <ContentBox type="definition" title="Definition 7.7-1 (有向集合とネット)">
                <p>順序 <InlineMath math="\preceq" />（反射律と推移律を満たす関係）をもつ空でない集合 <InlineMath math="\Lambda" /> が、任意の <InlineMath math="\alpha, \beta" /> に対して <InlineMath math="\alpha \preceq \gamma" /> かつ <InlineMath math="\beta \preceq \gamma" /> となる <InlineMath math="\gamma" /> をもつとき、<InlineMath math="\Lambda" /> を<b>有向集合（directed set）</b>という。有向集合から <InlineMath math="X" /> への写像 <InlineMath math="(x_{\alpha})_{\alpha \in \Lambda}" /> を、<InlineMath math="X" /> の<b>ネット（有向点族、net）</b>という。</p>
                <p>任意の近傍 <InlineMath math="U" />（<InlineMath math="x" /> の近傍）に対し、ある <InlineMath math="\alpha_0" /> があって <InlineMath math="\alpha \succeq \alpha_0" /> ならば <InlineMath math="x_{\alpha} \in U" /> となるとき、ネットは <InlineMath math="x" /> に<b>収束する</b>といい、<InlineMath math="x_{\alpha} \to x" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.7-1 (近傍で添字づけたネット)">
                <p><InlineMath math="x" /> の開近傍の全体を、<InlineMath math="U \preceq V" /> を <InlineMath math="V \subset U" /> と定めて順序づける。<InlineMath math="U \cap V" /> が共通の上界なので有向集合である。各 <InlineMath math="U" /> から点 <InlineMath math="x_U \in U" /> を選ぶと、ネット <InlineMath math="(x_U)" /> は <InlineMath math="x" /> に収束する。自然数の集合は有向集合なので、点列もネットである。</p>
            </ContentBox>
            <p className="leading-relaxed">この「近傍で添字づける」構成が、点列の限界を乗り越える鍵です。</p>

            <ContentBox type="theorem" title="Theorem 7.7-1 (閉包と連続性の特徴付け)">
                <p>(1) <InlineMath math="x \in \bar{A}" /> であるための必要十分条件は、<InlineMath math="x" /> に収束する <InlineMath math="A" /> のネットが存在することである。</p>
                <p>(2) 写像 <InlineMath math="f \colon X \to Y" /> が点 <InlineMath math="x" /> で連続であるための必要十分条件は、<InlineMath math="x_{\alpha} \to x" /> ならば <InlineMath math="f(x_{\alpha}) \to f(x)" /> が成り立つことである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="x \in \bar{A}" /> ならば、各開近傍 <InlineMath math="U" /> は <InlineMath math="A" /> と交わるので、<InlineMath math="x_U \in U \cap A" /> を選べば <InlineMath math="x_U \to x" /> である。逆に <InlineMath math="A" /> のネットが <InlineMath math="x" /> に収束すれば、どの近傍も <InlineMath math="A" /> の点を含むので <InlineMath math="x \in \bar{A}" /> である。</p>
                <p>(2) <InlineMath math="f" /> が連続で <InlineMath math="x_{\alpha} \to x" /> とする。<InlineMath math="f(x)" /> の近傍 <InlineMath math="V" /> に対し <InlineMath math="f^{-1}(V)" /> は <InlineMath math="x" /> の近傍なので、先の方の <InlineMath math="x_{\alpha}" /> はそこに入る。逆に <InlineMath math="f" /> が <InlineMath math="x" /> で連続でないとする。ある <InlineMath math="V" /> があって、どの開近傍 <InlineMath math="U" /> にも <InlineMath math="f(x_U) \notin V" /> となる <InlineMath math="x_U \in U" /> がある。このネットは <InlineMath math="x" /> に収束するが、<InlineMath math="f(x_U)" /> は <InlineMath math="f(x)" /> に収束しない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次の例は、点列では閉包がとらえられないことを示します。</p>

            <ContentBox type="example" title="Example 7.7-2 (点列では届かない閉包の点)">
                <p>非可算集合 <InlineMath math="X" /> に補可算位相（補集合が可算な集合と空集合を開集合とする）を入れる。収束する点列は、ある番号から先が一定になる。実際、極限と異なる項の全体は可算なので、その補集合が極限の開近傍になる。したがって <InlineMath math="A = X \setminus \{ p \}" /> の点列は <InlineMath math="p" /> に収束しないが、<InlineMath math="p \in \bar{A}" /> である。Theorem 7.7-1 により、<InlineMath math="p" /> に収束する <InlineMath math="A" /> のネットは存在する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フィルターと収束</h2>
            <p className="leading-relaxed">ネットの収束で本質的なのは、「先の方の点がどの集合に入るか」という集合の族です。これを直接扱うのがフィルターです。</p>

            <ContentBox type="definition" title="Definition 7.7-2 (フィルター)">
                <p><InlineMath math="X" /> の部分集合の空でない族 <InlineMath math="\mathcal{F}" /> が、次の条件を満たすとき、<InlineMath math="X" /> 上の<b>フィルター（filter）</b>という。</p>
                <p>(1) <InlineMath math="\emptyset \notin \mathcal{F}" />。</p>
                <p>(2) <InlineMath math="A, B \in \mathcal{F}" /> ならば <InlineMath math="A \cap B \in \mathcal{F}" />。</p>
                <p>(3) <InlineMath math="A \in \mathcal{F}" /> かつ <InlineMath math="A \subset B" /> ならば <InlineMath math="B \in \mathcal{F}" />。</p>
                <p>点 <InlineMath math="x" /> の近傍全体 <InlineMath math="\mathcal{N}(x)" /> が <InlineMath math="\mathcal{N}(x) \subset \mathcal{F}" /> を満たすとき、<InlineMath math="\mathcal{F}" /> は <InlineMath math="x" /> に<b>収束する</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.7-3 (近傍フィルターと単項フィルター)">
                <p><InlineMath math="\mathcal{N}(x)" /> はフィルターで、<InlineMath math="x" /> に収束する。点 <InlineMath math="p" /> を含む集合全体もフィルターである。ネット <InlineMath math="(x_{\alpha})" /> に対し、「ある <InlineMath math="\alpha_0" /> から先の <InlineMath math="x_{\alpha}" /> をすべて含む集合」の全体はフィルターであり、その収束はネットの収束と一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">包含関係で極大なフィルターを<b>超フィルター（極大フィルター、ultrafilter）</b>といいます。ツォルンの補題により、どんなフィルターもある超フィルターに含まれます。</p>

            <ContentBox type="lemma" title="Lemma 7.7-1 (超フィルターの性質)">
                <p><InlineMath math="\mathcal{U}" /> が超フィルターならば、任意の <InlineMath math="A \subset X" /> について <InlineMath math="A \in \mathcal{U}" /> または <InlineMath math="X \setminus A \in \mathcal{U}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A \notin \mathcal{U}" /> とする。すべての <InlineMath math="B \in \mathcal{U}" /> が <InlineMath math="A \cap B \neq \emptyset" /> を満たすと仮定する。ある <InlineMath math="B \in \mathcal{U}" /> について <InlineMath math="A \cap B" /> を含む集合の全体は、<InlineMath math="\mathcal{U}" /> と <InlineMath math="A" /> を含むフィルターになる。これは <InlineMath math="\mathcal{U}" /> より真に大きく、極大性に反する。よって <InlineMath math="A \cap B = \emptyset" /> となる <InlineMath math="B \in \mathcal{U}" /> がある。<InlineMath math="B \subset X \setminus A" /> なので <InlineMath math="X \setminus A \in \mathcal{U}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この性質を使うと、コンパクト性が収束の言葉で表せます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コンパクト性の特徴付け</h2>
            <p className="leading-relaxed">コンパクト性は「どんな超フィルターも収束する」という性質にほかなりません。</p>

            <ContentBox type="theorem" title="Theorem 7.7-2 (超フィルターによる特徴付け)">
                <p><InlineMath math="X" /> がコンパクトであるための必要十分条件は、<InlineMath math="X" /> 上のすべての超フィルターが収束することである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性を示す。超フィルター <InlineMath math="\mathcal{U}" /> がどの点にも収束しないとする。各 <InlineMath math="x" /> に、<InlineMath math="\mathcal{U}" /> に属さない開近傍 <InlineMath math="V_x" /> がある。有限個の <InlineMath math="V_{x_1}, \ldots, V_{x_k}" /> が <InlineMath math="X" /> を覆う。Lemma 7.7-1 より <InlineMath math="X \setminus V_{x_i} \in \mathcal{U}" /> であり、その共通部分は空集合になる。これは (1)(2) に反する。</p>
                <p>十分性を示す。<InlineMath math="X" /> がコンパクトでないとすると、有限部分被覆をもたない開被覆 <InlineMath math="\{ V_i \}" /> がある。補集合 <InlineMath math="X \setminus V_i" /> の有限個の共通部分は空でないので、これらを含むフィルターがあり、超フィルター <InlineMath math="\mathcal{U}" /> に拡大できる。仮定により <InlineMath math="\mathcal{U}" /> はある <InlineMath math="x" /> に収束する。<InlineMath math="x \in V_i" /> とすると <InlineMath math="V_i \in \mathcal{U}" /> であり、<InlineMath math="X \setminus V_i \in \mathcal{U}" /> と矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理から、§7.4 のチコノフの定理の短い別証明が得られます。積空間の超フィルターは、各成分への像も超フィルターになり、成分ごとに収束すれば積空間で収束するからです。</p>

            <ContentBox type="remark" title="ネットとフィルターの使い分け">
                <p>ネットは点列の言葉をそのまま使えるので、解析学でよく使われます。リーマン積分も、分割を有向集合とするネットの極限とみなせます。フィルターは集合の言葉で書けて、超フィルターを使う議論に向いています。超フィルターは、数理論理学の超積の構成にも現れます（4-21 数理論理学II）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.7 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ネットは、有向集合を添字とする点の族である。</li>
                    <li>閉包と連続性は、一般の位相空間でもネットの収束で特徴付けられる。</li>
                    <li>フィルターは、近傍フィルターを含むとき収束するという。</li>
                    <li>コンパクト性は、すべての超フィルターが収束することと同値である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
