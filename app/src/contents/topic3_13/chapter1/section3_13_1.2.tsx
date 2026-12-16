import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ContractibleSpaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ホモトピー同値の考え方で、最も単純な「形」は、1 点とホモトピー同値な空間です。このような空間は、連続的に 1 点につぶせるので、「穴」や「つながり方の複雑さ」をもちません。この節では、そのような可縮空間を定義し、いくつかの例と、可縮でない空間の見分け方を調べます。この性質は、§2.3 で基本群の自明性を導くときに使います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可縮空間の定義と例</h2>

            <p className="leading-relaxed">
                空間 <InlineMath math="X" /> がどれだけ単純かを測る基準として、最も単純な空間である 1 点との比較を考えます。
            </p>

            <ContentBox type="definition" title="Definition 1.2-1 (可縮空間)">
                <p>位相空間 <InlineMath math="X" /> が 1 点からなる空間とホモトピー同値であるとき、<InlineMath math="X" /> は<b>可縮（contractible）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.2-1 (<InlineMath math="\mathbb{R}^n" /> と閉円板は可縮)</span>}>
                <p>Example 1.1-3 により <InlineMath math="\mathbb{R}^n" /> は可縮である。閉円板 <InlineMath math="D^n = \{x \in \mathbb{R}^n : |x| \leqq 1\}" /> も、同様に可縮である。実際、定値写像 <InlineMath math="f : D^n \to \{0\}" /> と包含写像 <InlineMath math="g : \{0\} \to D^n" /> に対し、<InlineMath math="f \circ g = \mathrm{id}" /> で、</p>
                <BlockMath math="H(x, t) = t\,x" />
                <p>は <InlineMath math="|H(x, t)| \leqq |x| \leqq 1" /> より <InlineMath math="D^n" /> の中にあり、<InlineMath math="g \circ f" /> から <InlineMath math="\mathrm{id}_{D^n}" /> へのホモトピーである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                可縮性は、「恒等写像が定値写像にホモトピックである」と言い換えられます。こちらの形のほうが、実際に可縮性を確かめるときに使いやすくなります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (可縮性の同値条件)">
                <p>空でない位相空間 <InlineMath math="X" /> について、次は同値である。</p>
                <p>(1) <InlineMath math="X" /> は可縮である。</p>
                <p>(2) ある <InlineMath math="x_0 \in X" /> に対し、恒等写像 <InlineMath math="\mathrm{id}_X" /> が定値写像 <InlineMath math="c_{x_0} : X \to X" />（<InlineMath math="c_{x_0}(x) = x_0" />）にホモトピックである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) ならば (2)：<InlineMath math="f : X \to \{*\}" />、<InlineMath math="g : \{*\} \to X" /> が Definition 1.1-2 を満たすとし、<InlineMath math="x_0 = g(*)" /> とおく。<InlineMath math="g \circ f = c_{x_0}" /> であるから、<InlineMath math="g \circ f \simeq \mathrm{id}_X" /> は <InlineMath math="c_{x_0} \simeq \mathrm{id}_X" /> であり、Proposition 1.1-1 (2) により <InlineMath math="\mathrm{id}_X \simeq c_{x_0}" /> を得る。</p>
                <p className="mt-4">(2) ならば (1)：<InlineMath math="f : X \to \{*\}" /> を定値写像、<InlineMath math="g(*) = x_0" /> とする。<InlineMath math="f \circ g = \mathrm{id}_{\{*\}}" /> で、<InlineMath math="g \circ f = c_{x_0} \simeq \mathrm{id}_X" /> であるから、<InlineMath math="X" /> は 1 点とホモトピー同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.2-2 (星形集合は可縮)">
                <p><InlineMath math="C \subset \mathbb{R}^n" /> が点 <InlineMath math="x_0 \in C" /> に関して星形（<InlineMath math="C" /> の各点 <InlineMath math="x" /> について、線分 <InlineMath math="x_0 x" /> が <InlineMath math="C" /> に含まれる）であるとき、</p>
                <BlockMath math="H(x, t) = (1 - t)x + t\,x_0" />
                <p>は <InlineMath math="C" /> の中の連続写像で、<InlineMath math="H(x, 0) = x" />、<InlineMath math="H(x, 1) = x_0" /> を満たす。Proposition 1.2-1 により <InlineMath math="C" /> は可縮である。凸集合は、すべての点に関して星形であるから可縮である。</p>
                <p>たとえば、座標軸上の線分 <InlineMath math="\{(s, 0) : 0 \leqq s \leqq 1\} \cup \{(0, s) : 0 \leqq s \leqq 1\}" /> は凸ではないが、原点に関して星形であるから可縮である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">可縮でない空間</h2>

            <p className="leading-relaxed">
                では、可縮でないことは、どのように示せばよいのでしょうか。ホモトピー同値で不変な性質を探すことが基本方針です。最も簡単な不変量が、連結性です。
            </p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (可縮空間は弧状連結)">
                <p>可縮な位相空間は弧状連結である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X" /> を可縮とする。Proposition 1.2-1 により、<InlineMath math="x_0 \in X" /> と、<InlineMath math="H(x, 0) = x" />、<InlineMath math="H(x, 1) = x_0" /> を満たす連続写像 <InlineMath math="H : X \times I \to X" /> が存在する。各 <InlineMath math="x \in X" /> に対して <InlineMath math="t \mapsto H(x, t)" /> は連続であり、<InlineMath math="x" /> から <InlineMath math="x_0" /> への道を与える。したがって、任意の 2 点は <InlineMath math="x_0" /> を経由する道で結ばれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 1.2-3 (非連結な空間は可縮でない)">
                <p>2 点からなる離散空間 <InlineMath math="S^0 = \{-1, 1\}" /> は、弧状連結でないから、Proposition 1.2-2 により可縮でない。同様に、<InlineMath math="\mathbb{R} \setminus \{0\}" />（2 つの開半直線の和）や、2 つの離れた閉区間の和 <InlineMath math="[0, 1] \cup [2, 3]" /> も可縮でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                しかし、連結であっても可縮とは限りません。たとえば円周 <InlineMath math="S^1" /> は弧状連結ですが、可縮ではありません。これを示すには連結性より細かい不変量が必要で、§2.2 で導入する基本群と、§3.1 の計算（Corollary 3.1-1）がその役割を果たします。
            </p>

            <ContentBox type="remark" title="可縮性と連結性の違い">
                <p>可縮ならば弧状連結ですが、逆は成り立ちません。<InlineMath math="S^1" /> は弧状連結ですが可縮でなく、その理由は「円を 1 周するループが 1 点につぶれない」ことにあります。これは、Corollary 3.1-1 で基本群を用いて厳密に示します。一方、<InlineMath math="S^n" />（<InlineMath math="n \geqq 2" />）も可縮ではありませんが、その証明には基本群では不十分で、高次ホモトピー群やホモロジー群（代数的トポロジー）が必要になります。このように、可縮でない空間の「形」を検出する道具を段階的に作ることが、位相幾何学の中心課題の 1 つです。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「可縮空間」を学びました。大切な点を次に整理します。続く §1.3 では「レトラクション」に進みます。
            </p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>1 点とホモトピー同値な空間を可縮空間という（Definition 1.2-1）。</li>
                    <li>可縮性は、恒等写像が定値写像にホモトピックであることと同値である（Proposition 1.2-1）。</li>
                    <li>凸集合や星形集合、<InlineMath math="\mathbb{R}^n" />、<InlineMath math="D^n" /> は可縮である。</li>
                    <li>可縮空間は弧状連結であるが、逆は成り立たない（Proposition 1.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
