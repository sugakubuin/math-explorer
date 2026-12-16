import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function CofactorExpansion() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            {/* Intro */}
            <p>
                <InlineMath math="3 \times 3" /> 以下の行列式はサラスの方法で計算できましたが、
                <InlineMath math="4 \times 4" /> 以上の行列式を計算するにはどうすればよいでしょうか。
                その答えが「余因子展開（Co-factor expansion）」です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 余因子展開
            ────────────────────────────── */}
            <p className="leading-relaxed">サラスの方法は4次以上には使えないので、次数によらない計算法が必要です。この節で学ぶ方法は、任意の次数の行列式に適用できます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">余因子展開（一般の行列式）</h2>

            {/* Definition 4.3-1 */}
            <p className="leading-relaxed">3次の行列式の6つの項を、第1行の成分でくくってみると、かっこの中には2次の行列式が現れます。つまり大きな行列式は、小さな行列式の組み合わせで表せます。この仕組みを一般化するために、まず部品となる量に名前を付けます。</p>

            <ContentBox type="definition" title="Definition 4.3-1 （余因子）">
                <p>
                    <InlineMath math="n \times n" /> 行列 <InlineMath math="A" /> の第 <InlineMath math="i" /> 行と第 <InlineMath math="j" /> 列を取り除いてできる
                    <InlineMath math="(n-1) \times (n-1)" /> 行列を <InlineMath math="M_{ij}" /> とし、
                    その行列式 <InlineMath math="|M_{ij}|" /> を <InlineMath math="a_{ij}" /> の<strong>小行列式</strong>（minor）という。
                </p>
                <p className="mt-2">
                    また、これに符号 <InlineMath math="(-1)^{i+j}" /> をつけた値
                    <BlockMath math="C_{ij} = (-1)^{i+j} |M_{ij}|" />
                    を <InlineMath math="a_{ij}" /> の<strong>余因子</strong>（cofactor）という。
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                    符号は市松模様になります：
                    <InlineMath math="\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}" />
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 （小行列式と余因子）">
                <p><InlineMath math="A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{pmatrix}" /> の <InlineMath math="a_{12} = 2" /> について、第1行と第2列を取り除くと</p>
                <BlockMath math="M_{12} = \begin{pmatrix} 4 & 6 \\ 7 & 9 \end{pmatrix}, \qquad |M_{12}| = 36 - 42 = -6" />
                <p>である。<InlineMath math="1 + 2 = 3" /> は奇数なので、余因子は <InlineMath math="C_{12} = (-1)^{3} \cdot (-6) = 6" /> である。小行列式と余因子は符号が異なりうる。</p>
            </ContentBox>

            <p className="leading-relaxed">余因子には、位置に応じた符号 <InlineMath math="(-1)^{i+j}" /> が付いています。符号は左上が正で、隣に移るたびに入れ替わり、市松模様になります。小行列式の値そのものと、符号を付けた余因子とを混同しないようにしてください。</p>
            <p className="leading-relaxed">
                余因子を使うと、一般の次数の行列式を定義できます。3次の行列式（Definition 4.2-1）の6つの項を第1行の成分 <InlineMath math="a_{11}, a_{12}, a_{13}" /> でくくると、ちょうど <InlineMath math="a_{11}C_{11} + a_{12}C_{12} + a_{13}C_{13}" /> になります。
                この形を、そのまま一般の <InlineMath math="n" /> 次の定義として採用します。
            </p>

            <ContentBox type="definition" title="Definition 4.3-2 （n 次の行列式）">
                <p>
                    <InlineMath math="1 \times 1" /> 行列 <InlineMath math="(a)" /> の行列式を <InlineMath math="a" /> とする。
                    <InlineMath math="n \geq 2" /> のとき、<InlineMath math="(n-1)" /> 次の行列式がすでに定義されているとして、<InlineMath math="n \times n" /> 行列 <InlineMath math="A" /> の<strong>行列式</strong>を、第1行の成分と余因子を使って次で定める。
                </p>
                <BlockMath math="\begin{aligned} |A| = \det(A) &= \sum_{j=1}^{n} a_{1j} C_{1j} \\ &= a_{11}C_{11} + \cdots + a_{1n}C_{1n} \end{aligned}" />
                <p>
                    これを第1行に沿った<strong>余因子展開</strong>（cofactor expansion、ラプラス展開）という。
                    <InlineMath math="n = 2, 3" /> のとき、この定義は Definition 4.1-1、4.2-1 と一致する。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-2 （余因子展開による計算）">
                <p>次の行列の行列式を、第1行で展開して求めよ。</p>
                <BlockMath math="A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{pmatrix}" />
                <p className="font-bold mt-4">解．</p>
                <BlockMath math="
                    \begin{aligned}
                    |A| = &\  1 \cdot C_{11} + 2 \cdot C_{12} + 3 \cdot C_{13} \\
                        = &\  1 \cdot (-1)^{1+1} \begin{vmatrix} 5 & 6 \\ 8 & 9 \end{vmatrix} \\
                         & + 2 \cdot (-1)^{1+2} \begin{vmatrix} 4 & 6 \\ 7 & 9 \end{vmatrix} \\
                         & + 3 \cdot (-1)^{1+3} \begin{vmatrix} 4 & 5 \\ 7 & 8 \end{vmatrix} \\
                        = &\  1(45-48) - 2(36-42) + 3(32-35) \\
                        = &\  -3 + 12 - 9 = 0
                    \end{aligned}
                " />
                <p>サラスの方法で求めた Example 4.2-1 の値と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">定義では第1行を特別扱いしましたが、実はどの行、どの列で展開しても同じ値になります。これは計算のうえでとても便利な事実です。</p>

            {/* Theorem 4.3-1 */}
            <ContentBox type="theorem" title="Theorem 4.3-1 （余因子展開）">
                <p>
                    <InlineMath math="n \times n" /> 行列 <InlineMath math="A" /> の行列式 <InlineMath math="|A|" /> は、任意の行または列に沿って展開できる。すなわち、任意の <InlineMath math="i, j" /> について次が成り立つ。
                </p>
                <p className="mt-2 text-blue-600 font-bold">第 <InlineMath math="i" /> 行での展開：</p>
                <BlockMath math="\begin{aligned} |A| &= \sum_{j=1}^n a_{ij} C_{ij} \\ &= a_{i1}C_{i1} + a_{i2}C_{i2} + \dots + a_{in}C_{in} \end{aligned}" />
                <p className="mt-2 text-blue-600 font-bold">第 <InlineMath math="j" /> 列での展開：</p>
                <BlockMath math="\begin{aligned} |A| &= \sum_{i=1}^n a_{ij} C_{ij} \\ &= a_{1j}C_{1j} + a_{2j}C_{2j} + \dots + a_{nj}C_{nj} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    この定理の証明には、行列式を成分から直接書き下す公式が必要なので、次の §4.4 で置換を導入してから行う。
                    行についての展開は Theorem 4.4-1 で示す。
                    列についての展開は、Proposition 4.4-1 から従う転置の不変性 <InlineMath math="|{}^t A| = |A|" /> を使い、<InlineMath math="{}^t A" /> の第 <InlineMath math="j" /> 行での展開に書き直せば得られる
                    （<InlineMath math="{}^t A" /> から第 <InlineMath math="j" /> 行と第 <InlineMath math="i" /> 列を除いた行列は <InlineMath math="{}^t M_{ij}" /> であり、その行列式は <InlineMath math="|M_{ij}|" /> に等しい）。
                    §4.4 の議論はこの定理を使わないので、循環論法にはならない。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理は、どの行、どの列を選んで展開しても同じ値になることを主張しています。したがって、計算する側は一番楽な行や列を自由に選べます。</p>

            <ContentBox type="remark" title="0 の多い行・列を選ぶ">
                <p>
                    余因子展開はどの行・列で行っても結果は同じなので、
                    <strong>「0が多く含まれる行（または列）」</strong>を選んで展開するのが鉄則です。
                    成分が <InlineMath math="0" /> の項 <InlineMath math="0 \cdot C_{ij}" /> は、余因子を計算する必要がないため、手間を大幅に省けます。
                </p>
            </ContentBox>

            {/* Example 4.3-3 */}
            <p className="leading-relaxed">Example 4.3-2 では、第1行の3つの成分それぞれに2次の行列式を計算しました。次の4次の例で、<InlineMath math="0" /> の多い行を選ぶ利点を確かめます。</p>

            <ContentBox type="example" title="Example 4.3-3 （0の多い行での展開）">
                <p>次の行列式を求めよ。</p>
                <BlockMath math="B = \begin{pmatrix} 1 & 2 & 3 & 4 \\ 0 & 2 & 0 & 0 \\ 5 & 6 & 7 & 8 \\ 9 & 0 & 1 & 2 \end{pmatrix}" />
                <p className="font-bold mt-4">解．</p>
                <p>
                    第2行に0が3つあるので、第2行で展開する。
                </p>
                <BlockMath math="
                    \begin{aligned}
                    |B| &= 0 \cdot C_{21} + 2 \cdot C_{22} + 0 \cdot C_{23} + 0 \cdot C_{24} \\
                        &= 2 \cdot (-1)^{2+2} \begin{vmatrix} 1 & 3 & 4 \\ 5 & 7 & 8 \\ 9 & 1 & 2 \end{vmatrix}
                    \end{aligned}
                " />
                <p>
                    残った3次の行列式を、さらに第1行で展開する。
                </p>
                <BlockMath math="
                    \begin{aligned}
                    \begin{vmatrix} 1 & 3 & 4 \\ 5 & 7 & 8 \\ 9 & 1 & 2 \end{vmatrix}
                    &= 1(14 - 8) - 3(10 - 72) \\ &\quad + 4(5 - 63) \\
                    &= 6 + 186 - 232 = -40
                    \end{aligned}
                " />
                <p>よって次を得る。</p>
                <BlockMath math="|B| = 2 \cdot (-40) = -80" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <p className="leading-relaxed">余因子展開は、次数を1つずつ下げていく手順です。理論上はどんな大きさの行列にも使えますが、<InlineMath math="0" /> が少ない大きな行列では計算量が膨大になります。実際の計算では、次節以降の性質を使って <InlineMath math="0" /> を増やしてから展開します。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="n" /> 次の行列式は、第1行の余因子展開によって帰納的に定義される。</li>
                    <li><strong>余因子展開</strong>: 大きな行列式を小さな行列式の和に分解する手法。</li>
                    <li>どの行・列で展開しても値は同じになる。</li>
                    <li>計算を楽にするために、<InlineMath math="0" /> の多い行・列を選ぶのがポイント。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
