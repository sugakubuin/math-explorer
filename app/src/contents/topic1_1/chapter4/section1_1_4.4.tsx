import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PermutationDeterminant() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ここまで、行列式は余因子展開で計算してきました。本節では、成分から行列式を直接書き下す公式を与えます。この公式を使うと、余因子展開がどの行・どの列でも同じ値になる理由が説明できます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">この節の内容は、計算の技術というより理論の土台にあたります。まず、成分の選び方を数学の言葉で表すところから始めます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">置換とその符号</h2>
            <p className="leading-relaxed"><InlineMath math="3 \times 3" /> の行列式の6つの項は、各行・各列から成分を1つずつ選んだ積でした。選び方を表すのが置換です。</p>

            <ContentBox type="definition" title="Definition 4.4-1 (置換)">
                <p><InlineMath math="\{1, 2, \ldots, n\}" /> からそれ自身への全単射 <InlineMath math="\sigma" /> を、<InlineMath math="n" /> 文字の<b>置換（permutation）</b>という。その全体を <InlineMath math="S_n" /> と書く。置換の元の個数は <InlineMath math="n!" /> である。2つの文字 <InlineMath math="p, q" /> だけを入れ替える置換を<b>互換（transposition）</b>といい、<InlineMath math="(p\; q)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (3文字の置換)">
                <p><InlineMath math="\sigma(1) = 2" />、<InlineMath math="\sigma(2) = 3" />、<InlineMath math="\sigma(3) = 1" /> を、値を並べて <InlineMath math="231" /> と書く。<InlineMath math="S_3" /> の元は <InlineMath math="123, 132, 213, 231, 312, 321" /> の6個である。このうち <InlineMath math="213, 321, 132" /> が互換である。</p>
            </ContentBox>
            <p className="leading-relaxed">各項に付く符号は、並びがどれだけ「乱れて」いるかで決まります。</p>

            <ContentBox type="definition" title="Definition 4.4-2 (置換の符号)">
                <p><InlineMath math="i < j" /> かつ <InlineMath math="\sigma(i) > \sigma(j)" /> となる組 <InlineMath math="(i, j)" /> を、<InlineMath math="\sigma" /> の<b>転倒（inversion）</b>という。転倒の個数を <InlineMath math="\mathrm{inv}(\sigma)" /> とし、次の値を <InlineMath math="\sigma" /> の<b>符号（signature、sign）</b>という。<InlineMath math="\mathrm{sgn}(\sigma)" />、<InlineMath math="\varepsilon(\sigma)" /> などと書く。</p>
                <BlockMath math="\mathrm{sgn}(\sigma) = (-1)^{\mathrm{inv}(\sigma)}" />
                <p>符号が <InlineMath math="1" /> の置換を<b>偶置換</b>、<InlineMath math="-1" /> の置換を<b>奇置換</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-2 (符号の計算)">
                <p><InlineMath math="231" /> の転倒は、<InlineMath math="2" /> と <InlineMath math="1" />、<InlineMath math="3" /> と <InlineMath math="1" /> の2組である。よって <InlineMath math="\mathrm{sgn} = 1" /> である。<InlineMath math="321" /> の転倒は3組なので <InlineMath math="\mathrm{sgn} = -1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">符号の最も重要な性質は、2つの値を入れ替えると反転することです。</p>

            <ContentBox type="lemma" title="Lemma 4.4-1 (互換と符号)">
                <p><InlineMath math="\sigma \in S_n" /> と互換 <InlineMath math="\tau = (p\; q)" /> に対し、次が成り立つ。</p>
                <BlockMath math="\mathrm{sgn}(\sigma \circ \tau) = - \mathrm{sgn}(\sigma)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma \circ \tau" /> の値の並びは、<InlineMath math="\sigma" /> の並びの <InlineMath math="p" /> 番目と <InlineMath math="q" /> 番目を入れ替えたものである。まず隣り合う2つ（<InlineMath math="q = p + 1" />）を入れ替えると、その2つの間の転倒の有無が反転し、他の組は変わらない。よって転倒数は <InlineMath math="1" /> だけ増減する。</p>
                <p>一般の <InlineMath math="p < q" /> の入れ替えは、隣どうしの入れ替えを <InlineMath math="q - p" /> 回行って左の値を <InlineMath math="q" /> 番目へ運び、次に <InlineMath math="q - p - 1" /> 回行ってもう一方を <InlineMath math="p" /> 番目へ運べば実現できる。回数の合計 <InlineMath math="2(q - p) - 1" /> は奇数なので、符号は反転する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">置換による行列式の公式</h2>
            <p className="leading-relaxed">各行から1つずつ、列が重ならないように成分を選んで掛け、符号を付けて足し合わせます。</p>

            <ContentBox type="definition" title="Definition 4.4-3 (置換の和)">
                <p><InlineMath math="n \times n" /> 行列 <InlineMath math="A = (a_{ij})" /> に対し、次の和を <InlineMath math="D(A)" /> とおく。</p>
                <BlockMath math="D(A) = \sum_{\sigma \in S_n} \mathrm{sgn}(\sigma)\, a_{1 \sigma(1)} a_{2 \sigma(2)} \cdots a_{n \sigma(n)}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-3 (2次と3次)">
                <p><InlineMath math="n = 2" /> では <InlineMath math="\sigma = 12, 21" /> なので <InlineMath math="D(A) = a_{11} a_{22} - a_{12} a_{21}" /> である。<InlineMath math="n = 3" /> では、偶置換 <InlineMath math="123, 231, 312" /> が正の3項を、奇置換 <InlineMath math="132, 213, 321" /> が負の3項を与え、サラスの方法と一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">この和が、これまで学んだ行列式そのものであることを示します。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (置換の公式と行列式)">
                <p>任意の正方行列 <InlineMath math="A" /> と任意の行番号 <InlineMath math="i" /> について、次が成り立つ。</p>
                <BlockMath math="D(A) = \sum_{j = 1}^{n} a_{ij} C_{ij}" />
                <p>ここで <InlineMath math="C_{ij}" /> の中の小行列式は <InlineMath math="D" /> で計算する。したがって <InlineMath math="D(A)" /> は行列式 <InlineMath math="|A|" /> に等しく、どの行で余因子展開しても同じ値になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D(A)" /> の項を、<InlineMath math="\sigma(i) = j" /> の値ごとに分ける。<InlineMath math="\sigma(i) = j" /> である項の和は <InlineMath math="a_{ij}" /> でくくれる。残りの積は、第 <InlineMath math="i" /> 行と第 <InlineMath math="j" /> 列を除いた行列 <InlineMath math="M_{ij}" /> から、行も列も重ならないように選んだものである。</p>
                <p>符号を調べる。<InlineMath math="\sigma" /> の並びから <InlineMath math="i" /> 番目の値 <InlineMath math="j" /> を除いた並びを <InlineMath math="\sigma'" /> とする。<InlineMath math="j" /> が関係する転倒の個数を <InlineMath math="k" /> とする。<InlineMath math="j" /> より前にある <InlineMath math="i - 1" /> 個の値のうち、<InlineMath math="j" /> より大きいものを <InlineMath math="m" /> 個とする。<InlineMath math="j" /> より小さい値は全部で <InlineMath math="j - 1" /> 個あり、そのうち <InlineMath math="i - 1 - m" /> 個が前にある。よって後ろには <InlineMath math="j - i + m" /> 個あり、<InlineMath math="k = m + (j - i + m)" /> となる。したがって <InlineMath math="(-1)^k = (-1)^{i + j}" /> であり、次を得る。</p>
                <BlockMath math="\mathrm{sgn}(\sigma) = (-1)^{i + j}\, \mathrm{sgn}(\sigma')" />
                <p><InlineMath math="\sigma(i) = j" /> となる <InlineMath math="\sigma" /> と <InlineMath math="\sigma' \in S_{n-1}" /> は1対1に対応するので、この部分の和は <InlineMath math="a_{ij} (-1)^{i+j} D(M_{ij})" /> である。<InlineMath math="j" /> について足せば主張を得る。</p>
                <p>
                    最後に <InlineMath math="D(A) = |A|" /> を <InlineMath math="n" /> についての帰納法で示す。<InlineMath math="n = 1" /> では両辺とも <InlineMath math="a_{11}" /> である。
                    <InlineMath math="(n-1)" /> 次で成り立つとすると、上の式で <InlineMath math="i = 1" /> とした右辺の <InlineMath math="D(M_{1j})" /> は <InlineMath math="|M_{1j}|" /> に等しく、右辺は Definition 4.3-2 の <InlineMath math="|A|" /> そのものになる。
                    よって <InlineMath math="D(A) = |A|" /> であり、上の式は、どの行 <InlineMath math="i" /> で展開しても <InlineMath math="|A|" /> が得られることを示している。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定理の証明では、行番号を1つ固定して、その行からどの列の成分を選んだかで項を分類しました。分類した各グループが、ちょうど成分と余因子の積になります。どの行を固定しても同じ和を分けているだけなので、展開の結果は行の選び方によりません。</p>

            <p className="leading-relaxed">行と列の役割を入れ替えられることも、公式から読み取れます。</p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (列についての公式)">
                <p>次が成り立つ。</p>
                <BlockMath math="D(A) = \sum_{\sigma \in S_n} \mathrm{sgn}(\sigma)\, a_{\sigma(1) 1} \cdots a_{\sigma(n) n}" />
                <p>特に <InlineMath math="D({}^t A) = D(A)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>積 <InlineMath math="a_{1 \sigma(1)} \cdots a_{n \sigma(n)}" /> を、第2の添字の順に並べ替えると <InlineMath math="a_{\sigma^{-1}(1) 1} \cdots a_{\sigma^{-1}(n) n}" /> となる。<InlineMath math="\sigma" /> の転倒 <InlineMath math="(i, j)" /> は、<InlineMath math="\sigma^{-1}" /> の転倒 <InlineMath math="(\sigma(j), \sigma(i))" /> に1対1に対応するので <InlineMath math="\mathrm{sgn}(\sigma^{-1}) = \mathrm{sgn}(\sigma)" /> である。<InlineMath math="\sigma" /> が <InlineMath math="S_n" /> 全体を動くと <InlineMath math="\sigma^{-1}" /> も全体を動くので、主張の式を得る。右辺は <InlineMath math="D({}^t A)" /> の定義そのものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この命題により、列についての余因子展開も正しいことがわかります。</p>

            <ContentBox type="remark" title="定義の選び方">
                <p>多くの教科書は、置換の和 <InlineMath math="D(A)" /> を行列式の定義とします。計算には余因子展開や掃き出し法が便利で、理論には置換の公式が便利です。項は <InlineMath math="n!" /> 個あるので、大きな行列の計算にこの公式を直接使うことはありません。置換と符号は、群論の対称群と交代群で改めて扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">置換の公式は、項の個数が階乗になるため数値計算には向きません。一方で、すべての成分が対等に扱われる形をしているので、行列式の性質を証明するのに適しています。次節では、この性質を整理して計算に活用します。</p>


            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>置換は文字の並べ替えで、符号は転倒の個数の偶奇で定まる。</li>
                    <li>互換を合成すると、符号は反転する。</li>
                    <li>行列式は、符号を付けた <InlineMath math="n!" /> 個の積の和で表せる。</li>
                    <li>この公式から、任意の行・列での余因子展開と、転置で値が変わらないことが従う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
