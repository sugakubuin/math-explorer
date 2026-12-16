import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function QuadraticReciprocity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed"><InlineMath math="p" /> が <InlineMath math="q" /> を法として平方数かどうかと、<InlineMath math="q" /> が <InlineMath math="p" /> を法として平方数かどうかは、一見無関係に見えます。ところが、この2つには単純な関係があります。ガウスが「黄金定理」と呼んだ平方剰余の相互法則です。以下、<InlineMath math="p, q" /> は相異なる奇素数とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">相互法則の主張と証明</h2>
            <p className="leading-relaxed">まず、小さい素数で観察します。2つの奇素数 <InlineMath math="p, q" /> について、「<InlineMath math="p" /> は <InlineMath math="q" /> を法として平方剰余か」と「<InlineMath math="q" /> は <InlineMath math="p" /> を法として平方剰余か」を並べて比べます。Example 7.2-1 で求めた <InlineMath math="11" /> の平方剰余も使います。</p>

            <ContentBox type="example" title="Example 7.3-1 (2つの記号の比較)">
                <p><InlineMath math="5" /> の平方剰余は <InlineMath math="1, 4" />、<InlineMath math="11" /> の平方剰余は <InlineMath math="1, 3, 4, 5, 9" /> である。<InlineMath math="11 \equiv 1 \pmod 5" /> は平方剰余で、<InlineMath math="5" /> も <InlineMath math="11" /> の平方剰余である。一方 <InlineMath math="3" /> と <InlineMath math="7" /> では、<InlineMath math="7 \equiv 1 \pmod 3" /> は剰余だが、<InlineMath math="3" /> は <InlineMath math="7" /> の非剰余である。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="5" /> と <InlineMath math="11" /> では答えが一致し、<InlineMath math="3" /> と <InlineMath math="7" /> では食い違いました。<InlineMath math="5 \equiv 1 \pmod 4" /> である一方、<InlineMath math="3" /> と <InlineMath math="7" /> はどちらも <InlineMath math="4" /> で割って <InlineMath math="3" /> 余ります。実は、一致するか食い違うかは、<InlineMath math="p, q" /> を <InlineMath math="4" /> で割った余りだけで決まります。これを証明するために、まずガウスの補題の指数 <InlineMath math="\nu" /> の偶奇を、床関数（<InlineMath math="x" /> 以下の最大の整数 <InlineMath math="\lfloor x \rfloor" />）の和 <InlineMath math="M" /> の偶奇で表します。この和は、あとで格子点の個数として解釈できます。</p>

            <ContentBox type="lemma" title="Lemma 7.3-1 (アイゼンシュタインの補題)">
                <p><InlineMath math="a" /> を <InlineMath math="p" /> で割れない奇数とし、<InlineMath math="P = (p-1)/2" /> とする。次が成り立つ。</p>
                <BlockMath math="\left( \frac{a}{p} \right) = (-1)^{M}, \qquad M = \sum_{k=1}^{P} \left\lfloor \frac{ka}{p} \right\rfloor" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="ka = p \lfloor ka/p \rfloor + s_k" />（<InlineMath math="0 < s_k < p" />）とする。ガウスの補題の記号で、<InlineMath math="s_k < p/2" /> なら <InlineMath math="r_k = s_k" />、<InlineMath math="s_k > p/2" /> なら <InlineMath math="r_k = p - s_k" /> である。後者の個数が <InlineMath math="\nu" /> である。<InlineMath math="a, p" /> は奇数なので、法 <InlineMath math="2" /> で次が成り立つ。</p>
                <BlockMath math="ka \equiv \lfloor ka/p \rfloor + s_k \pmod 2" />
                <p>また <InlineMath math="s_k \equiv r_k" />（<InlineMath math="s_k < p/2" /> のとき）、<InlineMath math="s_k \equiv r_k + 1" />（それ以外）である。<InlineMath math="k" /> について足すと、<InlineMath math="\displaystyle a \sum k \equiv M + \sum r_k + \nu" /> となる。<InlineMath math="r_k" /> は <InlineMath math="1, \ldots, P" /> の並べ替えで、<InlineMath math="a" /> は奇数だから、両辺の <InlineMath math="\displaystyle \sum k" /> が打ち消し合い、<InlineMath math="M \equiv \nu \pmod 2" /> を得る。ガウスの補題より結論が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">補題の <InlineMath math="M" /> には、図形的な意味があります。<InlineMath math="\lfloor ka/p \rfloor" /> は、<InlineMath math="x = k" /> の縦線上で、直線 <InlineMath math="y = ax/p" /> より下にある正の整数 <InlineMath math="y" /> の個数です。したがって <InlineMath math="M" /> は、<InlineMath math="1 \leq x \leq P" /> の範囲で直線の下にある格子点（座標がともに整数の点）の個数です。<InlineMath math="a = q" /> を素数にとると、<InlineMath math="p" /> と <InlineMath math="q" /> の役割を入れ替えた同じ数え上げが、直線の上側の格子点を数えることになります。ここに対称性が現れ、相互法則が得られます。</p>

            <ContentBox type="theorem" title="Theorem 7.3-1 (平方剰余の相互法則)">
                <p>相異なる奇素数 <InlineMath math="p, q" /> に対し、次が成り立つ。</p>
                <BlockMath math="\left( \frac{p}{q} \right) \left( \frac{q}{p} \right) = (-1)^{\frac{p-1}{2} \cdot \frac{q-1}{2}}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="P = (p-1)/2" />、<InlineMath math="Q = (q-1)/2" /> とし、格子点 <InlineMath math="(k, l)" />（<InlineMath math="1 \leq k \leq P" />、<InlineMath math="1 \leq l \leq Q" />）を考える。個数は <InlineMath math="PQ" /> である。このうち直線 <InlineMath math="py = qx" /> の上にある点はない。<InlineMath math="pl = qk" /> ならば <InlineMath math="p" /> は <InlineMath math="k" /> を割り切るが、<InlineMath math="1 \leq k < p" /> だからである。</p>
                <p>直線 <InlineMath math="y = qx/p" /> の下側の点は、各 <InlineMath math="k" /> で <InlineMath math="1 \leq l \leq \lfloor kq/p \rfloor" /> のものである。<InlineMath math="kq/p < q/2" /> なので、この <InlineMath math="l" /> は <InlineMath math="Q" /> 以下である。よって下側の点の個数は <InlineMath math="\displaystyle M_1 = \sum_{k \leq P} \lfloor kq/p \rfloor" /> である。同様に、上側の点の個数は <InlineMath math="\displaystyle M_2 = \sum_{l \leq Q} \lfloor lp/q \rfloor" /> である。したがって <InlineMath math="M_1 + M_2 = PQ" /> となる。Lemma 7.3-1 より、左辺の積は <InlineMath math="(-1)^{M_2 + M_1} = (-1)^{PQ}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">右辺の指数 <InlineMath math="\frac{p-1}{2} \cdot \frac{q-1}{2}" /> は、<InlineMath math="p, q" /> の両方が <InlineMath math="4" /> で割って <InlineMath math="3" /> 余るときだけ奇数になります。言い換えると、<InlineMath math="p, q" /> の少なくとも一方が <InlineMath math="4" /> で割って <InlineMath math="1" /> 余れば2つの記号は等しく、両方が <InlineMath math="3" /> 余れば符号が逆になります。Example 7.3-1 の観察は、この法則の特別な場合でした。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">記号の計算</h2>
            <p className="leading-relaxed">記号の計算は、次の順に進めます。まず、乗法性で分子を素因数に分け、<InlineMath math="-1" /> と <InlineMath math="2" /> は補充法則で処理します。残った奇素数 <InlineMath math="q" /> の記号だけに相互法則を使って、分子と分母を入れ替えます（合成数のまま入れ替えるには、ヤコビ記号という別の道具が必要になりますが、ここでは扱いません）。入れ替えたあとは、分子を分母で割った余りに置き換えて小さくできます（<InlineMath math="a \equiv b \pmod{p}" /> ならば記号の値は等しいからです）。この手順を繰り返すと、大きな数の記号も、互除法のように小さくしていけます。<InlineMath math="x^2 \equiv a" /> の解を探さずに、解があるかどうかだけを判定できる点が重要です。</p>

            <ContentBox type="example" title="Example 7.3-2 (記号の計算)">
                <p><InlineMath math="\left( \dfrac{31}{103} \right)" /> を計算する。<InlineMath math="31" /> と <InlineMath math="103" /> はともに <InlineMath math="4" /> で割って <InlineMath math="3" /> 余るので符号が反転し、<InlineMath math="103 \equiv 10 \pmod{31}" /> より次を得る。</p>
                <BlockMath math="\left( \frac{31}{103} \right) = - \left( \frac{10}{31} \right) = - \left( \frac{2}{31} \right) \left( \frac{5}{31} \right)" />
                <p><InlineMath math="31 \equiv -1 \pmod 8" /> より <InlineMath math="2" /> の記号は <InlineMath math="1" /> である。<InlineMath math="5 \equiv 1 \pmod 4" /> より <InlineMath math="\left( \dfrac{5}{31} \right) = \left( \dfrac{31}{5} \right) = \left( \dfrac{1}{5} \right) = 1" /> である。よって値は <InlineMath math="-1" /> で、<InlineMath math="x^2 \equiv 31 \pmod{103}" /> に解はない。</p>
            </ContentBox>
            <p className="leading-relaxed">相互法則からは、個々の計算だけでなく、「<InlineMath math="a" /> を固定したとき、<InlineMath math="a" /> を平方剰余にもつ素数 <InlineMath math="p" /> はどれか」という問いへの答えも導けます。オイラーの規準のままでは <InlineMath math="p" /> ごとに計算が必要ですが、相互法則で <InlineMath math="\left( \frac{a}{p} \right)" /> を <InlineMath math="\left( \frac{p}{a} \right)" /> に直すと、<InlineMath math="p" /> を <InlineMath math="4a" /> で割った余り（<InlineMath math="a = 3" /> なら <InlineMath math="12" /> で割った余り）だけで判定できるようになります。<InlineMath math="a = 3" /> で確かめます。</p>

            <ContentBox type="proposition" title="Proposition 7.3-1 (3が平方剰余となる素数)">
                <p><InlineMath math="p > 3" /> に対し、<InlineMath math="3" /> が <InlineMath math="p" /> の平方剰余であることは <InlineMath math="p \equiv \pm 1 \pmod{12}" /> と同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>相互法則より <InlineMath math="\left( \dfrac{3}{p} \right) = (-1)^{(p-1)/2} \left( \dfrac{p}{3} \right)" /> である。第1因子は <InlineMath math="p \equiv 1 \pmod 4" /> で <InlineMath math="1" />、<InlineMath math="3 \pmod 4" /> で <InlineMath math="-1" /> である。第2因子は <InlineMath math="p \equiv 1 \pmod 3" /> で <InlineMath math="1" />、<InlineMath math="2 \pmod 3" /> で <InlineMath math="-1" /> である。積が <InlineMath math="1" /> になるのは両因子が同じ値のときで、<InlineMath math="p \equiv 1" /> または <InlineMath math="11 \pmod{12}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">たとえば <InlineMath math="p = 11 \equiv -1 \pmod{12}" /> では、<InlineMath math="5^2 = 25 \equiv 3" /> なので、確かに <InlineMath math="3" /> は平方剰余です。<InlineMath math="p = 7" />（<InlineMath math="12" /> で割った余りは <InlineMath math="7" />）では、Example 7.3-1 のとおり非剰余です。「<InlineMath math="p" /> を法として <InlineMath math="3" /> が平方数か」という、法を動かす問題が、「<InlineMath math="p" /> を <InlineMath math="12" /> で割った余りは何か」という、法を固定した問題に変わりました。</p>

            <ContentBox type="remark" title="高次の相互法則へ">
                <p>ガウスは相互法則に何通りもの証明を与えました。ここで示した格子点の証明は、アイゼンシュタインによるものです。3次・4次の相互法則を経て、この法則は代数体の類体論へと発展しました（発展的な整数論）。分母が合成数の場合に記号を拡張したヤコビ記号を使うと、素因数分解せずに計算を進められます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>相互法則は、<InlineMath math="p" /> の <InlineMath math="q" /> に対する記号と、<InlineMath math="q" /> の <InlineMath math="p" /> に対する記号の関係を与える。</li>
                    <li>両方が <InlineMath math="4" /> で割って <InlineMath math="3" /> 余る場合に限り、2つの記号は異なる。</li>
                    <li>証明は、ガウスの補題と長方形内の格子点の数え上げによる。</li>
                    <li>補充法則と合わせると、記号は互除法のように計算できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
