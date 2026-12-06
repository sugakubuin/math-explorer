import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SmithNormalForm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                前節で、表示行列を基本変形で対角行列にできれば加群の構造が分かることを見ました。この節では、PID 上の任意の行列が、対角成分が順に割り切り合う対角行列（スミス標準形）に変形できることを証明し、その対角成分が行列から一意に定まることを示します。<InlineMath math="R" /> は PID とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">存在</h2>

            <p className="leading-relaxed">
                PID は UFD なので（Theorem 7.3-1）、<InlineMath math="0" /> でない元 <InlineMath math="a" /> の素元分解に現れる素元の個数（重複を込める）を <InlineMath math="\ell(a)" /> と書きます。単元では <InlineMath math="\ell = 0" /> です。<InlineMath math="d \mid a" /> で <InlineMath math="d" /> と <InlineMath math="a" /> が同伴でなければ <InlineMath math="\ell(d) < \ell(a)" /> です。
            </p>

            <ContentBox type="theorem" title="Theorem 11.2-1 (スミス標準形)">
                <p>PID <InlineMath math="R" /> 上の <InlineMath math="n \times m" /> 行列 <InlineMath math="A" /> に対し、可逆行列 <InlineMath math="P, Q" /> で</p>
                <BlockMath math="PAQ = \mathrm{diag}(d_1, \ldots, d_r, 0, \ldots, 0)" />
                <p>（<InlineMath math="d_i \neq 0" />、<InlineMath math="d_1 \mid d_2 \mid \cdots \mid d_r" />）となるものが存在する。ここで右辺は <InlineMath math="(i, i)" /> 成分が <InlineMath math="d_i" />（<InlineMath math="i \leq r" />）で他が <InlineMath math="0" /> の <InlineMath math="n \times m" /> 行列である。これを <InlineMath math="A" /> の<b>スミス標準形</b>（Smith normal form）という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左右から可逆行列を掛ける操作を「変形」と呼ぶ。<InlineMath math="A = 0" /> なら示すことはないので、<InlineMath math="A \neq 0" /> とし、<InlineMath math="n + m" /> についての帰納法で示す。</p>
                <p className="mt-2"><b>手順 1.</b> 行と列の入れ替えで、<InlineMath math="0" /> でない成分のうち <InlineMath math="\ell" /> が最小のものを <InlineMath math="(1, 1)" /> 成分 <InlineMath math="a" /> に移す。</p>
                <p className="mt-2"><b>手順 2.</b> 第 1 行に <InlineMath math="a" /> で割り切れない成分 <InlineMath math="b = a_{1j}" /> があるとする。<InlineMath math="d = \gcd(a, b)" /> とおくと、ベズーの等式（Theorem 6.4-1）より <InlineMath math="d = ax + by" /> と書け、<InlineMath math="a = da'" />、<InlineMath math="b = db'" /> とすると <InlineMath math="a'x + b'y = 1" /> である。第 1 列と第 <InlineMath math="j" /> 列に、行列式 <InlineMath math="1" /> の可逆行列</p>
                <BlockMath math="\begin{pmatrix} x & -b' \\ y & a' \end{pmatrix}" />
                <p>を右から掛ける（他の列は動かさない）と、新しい <InlineMath math="(1, 1)" /> 成分は <InlineMath math="ax + by = d" />、<InlineMath math="(1, j)" /> 成分は <InlineMath math="-ab' + ba' = 0" /> になる。<InlineMath math="a \nmid b" /> なので <InlineMath math="d" /> は <InlineMath math="a" /> と同伴でなく、<InlineMath math="\ell(d) < \ell(a)" /> である。第 1 列についても、行に対して同様の操作を行う。<InlineMath math="\ell" /> は負にならないので、この操作は有限回で終わり、<InlineMath math="(1, 1)" /> 成分 <InlineMath math="a" /> が第 1 行と第 1 列の成分をすべて割り切る状態になる。</p>
                <p className="mt-2"><b>手順 3.</b> 基本変形 (3) で第 1 行と第 1 列の他の成分を <InlineMath math="0" /> にし、<InlineMath math="A" /> を <InlineMath math="\begin{pmatrix} a & 0 \\ 0 & A' \end{pmatrix}" /> の形にする。<InlineMath math="A'" /> のある成分 <InlineMath math="a_{ij}" /> が <InlineMath math="a" /> で割り切れなければ、第 <InlineMath math="i" /> 行を第 1 行に加えると、第 1 行に <InlineMath math="a" /> で割り切れない成分が現れるので、手順 2 に戻ると <InlineMath math="\ell(a)" /> が真に減る。よって有限回で、<InlineMath math="a" /> が <InlineMath math="A'" /> のすべての成分を割り切る状態になる。</p>
                <p className="mt-2"><b>手順 4.</b> 帰納法の仮定より <InlineMath math="A'" /> はスミス標準形 <InlineMath math="\mathrm{diag}(d_2, \ldots, d_r, 0, \ldots)" /> に変形できる。<InlineMath math="A'" /> の変形は第 2 行以降・第 2 列以降の変形として <InlineMath math="A" /> に施せる。変形後の成分は <InlineMath math="A'" /> の成分の <InlineMath math="R" /> 係数の一次結合なので、<InlineMath math="a" /> で割り切れ、<InlineMath math="d_1 = a" /> とおくと <InlineMath math="d_1 \mid d_2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                対角化できても、対角成分が割り切り合っていなければスミス標準形ではありません。その場合も手順 3 の操作で調整できます。
            </p>

            <ContentBox type="example" title="Example 11.2-1 (スミス標準形の計算)">
                <p>(1) Example 11.1-2 の変形により、<InlineMath math="\mathbb{Z}" /> 上の <InlineMath math="\begin{pmatrix} 2 & 4 \\ 6 & 8 \end{pmatrix}" /> は <InlineMath math="\mathrm{diag}(2, 4)" /> に変形でき、<InlineMath math="2 \mid 4" /> なのでこれがスミス標準形である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathrm{diag}(4, 6)" /> は対角行列だが、<InlineMath math="4 \nmid 6" /> なのでスミス標準形ではない。第 2 行を第 1 行に加え、第 2 列から第 1 列を引き、第 1 行の <InlineMath math="-3" /> 倍を第 2 行に加えると</p>
                <BlockMath math="\begin{pmatrix} 4 & 0 \\ 0 & 6 \end{pmatrix} \to \begin{pmatrix} 4 & 6 \\ 0 & 6 \end{pmatrix} \to \begin{pmatrix} 4 & 2 \\ 0 & 6 \end{pmatrix} \to \begin{pmatrix} 4 & 2 \\ -12 & 0 \end{pmatrix}" />
                <p>となる。列を入れ替え、第 2 列から第 1 列の 2 倍を引き、行と列の符号を整えると</p>
                <BlockMath math="\begin{pmatrix} 2 & 4 \\ 0 & -12 \end{pmatrix} \to \begin{pmatrix} 2 & 0 \\ 0 & -12 \end{pmatrix} \to \begin{pmatrix} 2 & 0 \\ 0 & 12 \end{pmatrix}" />
                <p>を得る。よってスミス標準形は <InlineMath math="\mathrm{diag}(2, 12)" /> であり、加群としては <InlineMath math="\mathbb{Z}/4\mathbb{Z} \oplus \mathbb{Z}/6\mathbb{Z} \cong \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/12\mathbb{Z}" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一意性と計算</h2>

            <p className="leading-relaxed">
                スミス標準形の対角成分は、変形の手順によらず決まります。それを示すために、小行列式から作られる不変量を導入します。
            </p>

            <ContentBox type="definition" title="Definition 11.2-1 (行列式因子)">
                <p><InlineMath math="A" /> を PID 上の <InlineMath math="n \times m" /> 行列とし、<InlineMath math="1 \leq k \leq \min(n, m)" /> とする。<InlineMath math="A" /> から <InlineMath math="k" /> 個の行と <InlineMath math="k" /> 個の列を選んで得られる <InlineMath math="k" /> 次の小行列式全体の最大公約数を、<InlineMath math="A" /> の第 <InlineMath math="k" /> <b>行列式因子</b>（determinantal divisor）といい <InlineMath math="D_k(A)" /> と書く。<InlineMath math="D_k(A)" /> は単元倍を除いて定まり、小行列式がすべて <InlineMath math="0" /> なら <InlineMath math="D_k(A) = 0" /> である。また <InlineMath math="D_0(A) = 1" /> とおく。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.2-2 (行列式因子の計算)">
                <p><InlineMath math="A = \begin{pmatrix} 2 & 4 \\ 6 & 8 \end{pmatrix}" /> の 1 次の小行列式は成分 <InlineMath math="2, 4, 6, 8" /> なので <InlineMath math="D_1(A) = 2" /> である。2 次の小行列式は <InlineMath math="\det A = 16 - 24 = -8" /> だけなので <InlineMath math="D_2(A) = 8" /> である。<InlineMath math="D_1 = 2" />、<InlineMath math="D_2/D_1 = 4" /> は、スミス標準形 <InlineMath math="\mathrm{diag}(2, 4)" /> の対角成分に一致している。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この一致は偶然ではありません。行列式因子は変形で変わらないのです。
            </p>

            <ContentBox type="proposition" title="Proposition 11.2-1 (行列式因子の不変性とスミス標準形の一意性)">
                <p>可逆行列 <InlineMath math="P, Q" /> について <InlineMath math="D_k(PAQ) \sim D_k(A)" />（同伴）である。したがって <InlineMath math="A" /> のスミス標準形を <InlineMath math="\mathrm{diag}(d_1, \ldots, d_r, 0, \ldots)" /> とすると</p>
                <BlockMath math="D_k(A) \sim d_1 d_2 \cdots d_k \quad (k \leq r)" />
                <p>であり、<InlineMath math="k > r" /> では <InlineMath math="D_k(A) = 0" /> である。特に <InlineMath math="r" /> と、<InlineMath math="d_k \sim D_k(A)/D_{k-1}(A)" /> は単元倍を除いて <InlineMath math="A" /> から一意に定まる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="PA" /> の各行は <InlineMath math="A" /> の行の <InlineMath math="R" /> 係数の一次結合である。<InlineMath math="PA" /> の <InlineMath math="k" /> 次小行列式は、選んだ <InlineMath math="k" /> 行（それぞれ <InlineMath math="A" /> の行の一次結合を選んだ列に制限したもの）の行列式なので、行列式の各行についての多重線形性により、<InlineMath math="A" /> の同じ列を選んだ <InlineMath math="k" /> 次小行列式の <InlineMath math="R" /> 係数の一次結合になる。よって <InlineMath math="D_k(A) \mid D_k(PA)" /> である。<InlineMath math="A = P^{-1}(PA)" /> に同じ議論を使うと <InlineMath math="D_k(PA) \mid D_k(A)" /> となり、両者は同伴である。列についても同様なので <InlineMath math="D_k(PAQ) \sim D_k(A)" /> である。</p>
                <p className="mt-2">対角行列 <InlineMath math="S = \mathrm{diag}(d_1, \ldots, d_r, 0, \ldots)" /> の <InlineMath math="0" /> でない <InlineMath math="k" /> 次小行列式は、相異なる添字 <InlineMath math="i_1 < \cdots < i_k \leq r" /> についての <InlineMath math="\pm d_{i_1} \cdots d_{i_k}" /> である。<InlineMath math="d_1 \mid d_2 \mid \cdots" /> より <InlineMath math="d_j \mid d_{i_j}" /> なので、これらはすべて <InlineMath math="d_1 \cdots d_k" /> で割り切れ、<InlineMath math="d_1 \cdots d_k" /> 自身も小行列式である。よって <InlineMath math="D_k(S) \sim d_1 \cdots d_k" /> であり、<InlineMath math="k > r" /> では小行列式はすべて <InlineMath math="0" /> である。前半と合わせて主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Q}[x]" /> 上の行列でも同じ計算ができます。§11.5 で使う <InlineMath math="xI - A" /> の形の行列を扱います。
            </p>

            <ContentBox type="example" title={<span>Example 11.2-3 (<InlineMath math="xI - A" /> のスミス標準形)</span>}>
                <p><InlineMath math="A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}" /> について</p>
                <BlockMath math="xI - A = \begin{pmatrix} x - 1 & -1 \\ 0 & x - 1 \end{pmatrix}" />
                <p>である。成分に単元 <InlineMath math="-1" /> があるので <InlineMath math="D_1 = 1" />、<InlineMath math="D_2 = \det(xI - A) = (x - 1)^2" /> である。よってスミス標準形は <InlineMath math="\mathrm{diag}(1, (x - 1)^2)" /> である。一方 <InlineMath math="xI - I = \mathrm{diag}(x - 1, x - 1)" /> は既にスミス標準形である。<InlineMath math="A" /> と <InlineMath math="I" /> の特性多項式はともに <InlineMath math="(x - 1)^2" /> だが、スミス標準形は異なる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                スミス標準形の対角成分には、次のような名前が付いています。
            </p>

            <ContentBox type="remark" title="単因子と計算">
                <p>スミス標準形の <InlineMath math="0" /> でない対角成分 <InlineMath math="d_1, \ldots, d_r" /> を <InlineMath math="A" /> の<b>単因子</b>（invariant factor、不変因子）といいます。行列式因子を使えば変形なしで単因子が求まりますが、小行列式の個数は行列が大きくなると急速に増えるので、実際の計算では手順 1〜4 のような変形が使われます。<InlineMath math="\mathbb{Z}" /> 上ではユークリッドの互除法で変形を進められ、成分が途中で巨大になるのを抑える工夫をしたアルゴリズムが計算機代数システムに実装されています。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§11.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>PID 上の行列は、可逆行列による変形で <InlineMath math="\mathrm{diag}(d_1, \ldots, d_r, 0, \ldots)" />（<InlineMath math="d_1 \mid \cdots \mid d_r" />）に変形できる（スミス標準形）。</li>
                    <li>存在の証明では、ベズーの等式を用いて左上成分の素因数の個数を減らしていく。</li>
                    <li><InlineMath math="k" /> 次小行列式の最大公約数 <InlineMath math="D_k(A)" /> は変形で変わらず、<InlineMath math="d_k \sim D_k/D_{k-1}" /> によってスミス標準形は単元倍を除いて一意である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
