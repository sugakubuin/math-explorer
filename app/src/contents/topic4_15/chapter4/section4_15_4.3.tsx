import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4156 } from '../figures/Figures';

export default function Content4_15_4_3() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">既約表現の次元は標準盤の個数ですが、箱が多くなると、直接数えるのは大変です。驚くべきことに、この個数には、割り算だけの簡単な公式があります。各箱について、そこから右と下に伸びる鉤型の部分の大きさを掛け合わせるのです。これがフック長公式です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フック長と公式</h2>

            <ContentBox type="definition" title="Definition 4.3-1 (フックとフック長)">
                <p>ヤング図形の箱 <InlineMath math="(i, j)" /> に対し、その箱と、同じ行の右側の箱、同じ列の下側の箱からなる部分を<b>フック</b>（hook）といい、箱の個数を<b>フック長</b>（hook length）<InlineMath math="h(i, j)" /> という。次の式が成り立つ。</p>
                <BlockMath math="h(i, j) = \lambda_i - j + \lambda'_j - i + 1" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (形が3と2の場合)">
                <p><InlineMath math="\lambda = (3,2)" /> のフック長は、第1行が <InlineMath math="4, 3, 1" />、第2行が <InlineMath math="2, 1" /> である。公式により</p>
                <BlockMath math="f^{(3,2)} = \frac{5!}{4 \cdot 3 \cdot 1 \cdot 2 \cdot 1} = 5" />
                <p className="mt-2">となる。</p>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>形3と2のヤング図形の各箱のフック長と、1つのフックの形。</>}>
                <Fig4156 />
            </Figure>

            <p className="leading-relaxed">公式を述べる前に、行の長さをずらした数を使う形を用意します。ずらすことで、数がすべて異なるようになり、差の積が自然に現れます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">公式の証明</h2>

            <ContentBox type="theorem" title="Theorem 4.3-1 (行列式型の公式)">
                <p><InlineMath math="\lambda \vdash n" /> の行の数を <InlineMath math="k" />、<InlineMath math="l_i = \lambda_i + k - i" />、<InlineMath math="\displaystyle \Delta(l) = \prod_{i<j} (l_i - l_j)" /> とすると、次が成り立つ。</p>
                <BlockMath math="f^{\lambda} = \frac{n! \, \Delta(l)}{l_1! \, l_2! \cdots l_k!}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>末尾に長さ <InlineMath math="0" /> の行を許すと、右辺 <InlineMath math="F(\lambda)" /> は行の数の取り方によらず定まる式として扱える。標準盤で <InlineMath math="n" /> の箱を除くと <InlineMath math="\displaystyle f^{\lambda} = \sum f^{\mu}" />（<InlineMath math="\mu" /> は角の箱を1つ除いた図形）である。<InlineMath math="F" /> が同じ漸化式を満たすことを示す。<InlineMath math="l_i" /> を <InlineMath math="1" /> 減らすことが図形にならない場合は、<InlineMath math="l_i - 1 = l_{i+1}" /> で <InlineMath math="\Delta = 0" /> になるか、<InlineMath math="l_i = 0" /> である。よって示すべき式は</p>
                <BlockMath math="\sum_{i} l_i \, \Delta(l - \varepsilon_i) = n \, \Delta(l)" />
                <p className="mt-2">となる（<InlineMath math="\varepsilon_i" /> は第 <InlineMath math="i" /> 成分だけが <InlineMath math="1" /> のベクトル）。一般に、多項式 <InlineMath math="\displaystyle P(x, t) = \sum_i x_i \Delta(x + t \varepsilon_i)" /> は <InlineMath math="x_i" /> の入れ替えで符号が変わるので、<InlineMath math="\Delta(x)" /> で割り切れ、商は1次の斉次対称式 <InlineMath math="\displaystyle a \sum x_i + b t" /> である。<InlineMath math="t = 0" /> から <InlineMath math="a = 1" />、<InlineMath math="t" /> で微分して斉次式のオイラーの関係式を使うと <InlineMath math="b = k(k-1)/2" /> となる。<InlineMath math="t = -1" /> とし、<InlineMath math="\displaystyle \sum l_i - k(k-1)/2 = n" /> を使えば示すべき式を得る。空の図形では <InlineMath math="F = 1" /> なので、帰納法により <InlineMath math="F = f" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">漸化式の確認には対称式の恒等式を使いましたが、公式そのものは、数を代入するだけで使えます。</p>

            <ContentBox type="example" title="Example 4.3-2 (形が3と2での確認)">
                <p><InlineMath math="k = 2" />、<InlineMath math="l = (4, 2)" />、<InlineMath math="\Delta = 2" /> だから</p>
                <BlockMath math="f^{(3,2)} = \frac{5! \cdot 2}{4! \cdot 2!} = 5" />
                <p className="mt-2">である。</p>
            </ContentBox>

            <p className="leading-relaxed">この公式をフック長で書き直せば、目的の公式になります。</p>

            <p className="leading-relaxed">行列式型の公式は、行の長さをずらした数 <InlineMath math="l_i" /> の差積と階乗だけでできています。行の数が少ない図形では、これがそのまま計算に便利な形です。ただし、図形の見た目との関係は分かりにくいので、フック長に書き直します。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (フック長公式)">
                <p><InlineMath math="\lambda \vdash n" /> に対して、次が成り立つ。</p>
                <BlockMath math="\dim S^{\lambda} = f^{\lambda} = \frac{n!}{\prod_{(i,j)} h(i, j)}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>第 <InlineMath math="i" /> 行のフック長の積が <InlineMath math="\displaystyle l_i! / \prod_{j>i} (l_i - l_j)" /> であることを示せば、Theorem 4.3-1 から従う。第 <InlineMath math="i" /> 行のフック長は右に向かって真に減少し、最大は <InlineMath math="h(i,1) = l_i" /> である。<InlineMath math="j > i" /> について、<InlineMath math="l_i - l_j = \lambda_i - \lambda_j + j - i" /> はフック長に現れないことを示す。<InlineMath math="h(i,c)" /> がこれに等しいとすると <InlineMath math="\lambda'_c + \lambda_j = c + j - 1" /> となる。<InlineMath math="c \leq \lambda_j" /> なら <InlineMath math="\lambda'_c \geq j" /> で左辺は <InlineMath math="c + j" /> 以上、<InlineMath math="c > \lambda_j" /> なら <InlineMath math="\lambda'_c \leq j - 1" /> で左辺は <InlineMath math="c + j - 2" /> 以下となり、矛盾する。第 <InlineMath math="i" /> 行の <InlineMath math="\lambda_i" /> 個のフック長と <InlineMath math="k - i" /> 個の差は、<InlineMath math="1" /> から <InlineMath math="l_i" /> までの相異なる <InlineMath math="l_i" /> 個の数だから、ちょうどこれらで尽くされる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式は、割り算の結果が整数になることも保証しています。階乗をフック長の積が割り切るというのは、公式を知らなければ予想しにくい事実です。特別な形で具体的に計算してみます。</p>

            <ContentBox type="example" title="Example 4.3-3 (鉤型の分割)">
                <p><InlineMath math="\lambda = (n-k, 1^k)" /> のフック長は、角の箱で <InlineMath math="n" />、第1行の残りが <InlineMath math="1" /> から <InlineMath math="n-k-1" />、第1列の残りが <InlineMath math="1" /> から <InlineMath math="k" /> である。よって</p>
                <BlockMath math="\dim S^{\lambda} = \binom{n-1}{k}" />
                <p className="mt-2">となる。<InlineMath math="k = 1" /> では <InlineMath math="n - 1" /> 次の表現である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">応用</h2>

            <p className="leading-relaxed">フック長公式の応用として、2行の図形を調べます。</p>

            <p className="leading-relaxed">カタラン数は、括弧の正しい並べ方や、対角線を越えない格子の道の個数など、多くの数え上げに現れます。2行の標準盤もその1つで、数を小さい順に第1行か第2行に入れる手順が、道に対応します。</p>

            <ContentBox type="example" title="Example 4.3-4 (2行の長方形とカタラン数)">
                <p><InlineMath math="\lambda = (m, m)" /> のフック長は、第1行が <InlineMath math="m+1, m, \ldots, 2" />、第2行が <InlineMath math="m, m-1, \ldots, 1" /> である。よって</p>
                <BlockMath math="f^{(m,m)} = \frac{(2m)!}{(m+1)! \, m!}" />
                <p className="mt-2">であり、カタラン数になる。</p>
            </ContentBox>

            <p className="leading-relaxed">フック長は、行と列を入れ替えても変わりません。したがって <InlineMath math="\lambda" /> と <InlineMath math="\lambda'" /> の次元は等しくなります。次元だけでなく、表現の間にも関係があります。</p>

            <p className="leading-relaxed">次元が等しいという事実の背後には、表現の間の対応があります。行を対称化する操作と列を交代化する操作が、符号表現を掛けることで入れ替わるのです。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (共役分割と符号表現)">
                <p>次の同型が成り立つ。</p>
                <BlockMath math="S^{\lambda'} \cong S^{\lambda} \otimes \mathrm{sgn}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S^{\lambda} \otimes \mathrm{sgn}" /> は既約だから、ある <InlineMath math="\varphi(\lambda)" /> で <InlineMath math="S^{\varphi(\lambda)}" /> と同型であり、<InlineMath math="\varphi" /> は分割の全単射である。<InlineMath math="T" /> を形 <InlineMath math="\lambda" /> の盤、<InlineMath math="T'" /> をその転置とする。<InlineMath math="\sigma \in C_T" /> は <InlineMath math="\sigma e_T = \mathrm{sgn}(\sigma) e_T" /> を満たすので、<InlineMath math="S^{\lambda} \otimes \mathrm{sgn}" /> の中で <InlineMath math="e_T" /> は <InlineMath math="R_{T'} = C_T" /> で不変である。よって <InlineMath math="\{T'\} \mapsto e_T" /> が定める準同型 <InlineMath math="M^{\lambda'} \to S^{\lambda} \otimes \mathrm{sgn}" /> があり、全射である。双対的に <InlineMath math="S^{\varphi(\lambda)} \to M^{\lambda'}" /> が <InlineMath math="0" /> でないので、Proposition 4.2-1 により <InlineMath math="\varphi(\lambda) \trianglerighteq \lambda'" /> である。</p>
                <p className="mt-2"><InlineMath math="\displaystyle w(\lambda) = \sum_{i} \sum_{j \leq i} \lambda_j" />（<InlineMath math="i" /> は <InlineMath math="1" /> から <InlineMath math="n" />）は支配順序で真に増加する。<InlineMath math="w(\varphi(\lambda)) \geq w(\lambda')" /> の両辺を全分割にわたって足すと、どちらも <InlineMath math="\displaystyle \sum_{\mu} w(\mu)" /> になるので、すべて等号である。よって <InlineMath math="\varphi(\lambda) = \lambda'" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この対応を使うと、指標表の行の半分は、残りの半分に符号を掛けるだけで得られます。4次の場合に確かめます。</p>

            <ContentBox type="example" title="Example 4.3-5 (4次の場合)">
                <p><InlineMath math="S_4" /> では、<InlineMath math="(3,1)" /> と <InlineMath math="(2,1,1)" /> が共役で、指標は <InlineMath math="(3,1,-1,0,-1)" /> と <InlineMath math="(3,-1,-1,0,1)" /> である。<InlineMath math="(2,2)" /> は自分自身と共役で、指標は奇置換の類で <InlineMath math="0" /> になる。</p>
            </ContentBox>

            <p className="leading-relaxed">フック長公式は、対称群の表現の大きさを手早く見積もる道具になります。次の節では、部分群 <InlineMath math="S_{n-1}" /> に制限したとき、<InlineMath math="S^{\lambda}" /> がどう分解するかを調べます。</p>

            <ContentBox type="remark" title="確率による証明">
                <p>フック長公式には、多くの証明が知られています。グリーン、ニイエンハイス、ウィルフの証明では、図形の上を鉤の中でランダムに移動する「フックウォーク」を考えると、角に到達する確率がちょうど <InlineMath math="f^{\mu} / f^{\lambda}" /> になることを利用します。組合せ論と確率論が結び付く美しい例です。</p>
            </ContentBox>

            <p className="leading-relaxed">次元の公式は組合せ的に美しいだけでなく、実用的でもあります。大きな <InlineMath math="n" /> でも、図形を描けば数分で次元が計算できます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>フック長は、箱の右と下の箱の個数に <InlineMath math="1" /> を加えたものである。</li>
                    <li><InlineMath math="\dim S^{\lambda}" /> は、<InlineMath math="n!" /> をフック長の積で割った数である（Theorem 4.3-2）。</li>
                    <li>鉤型の分割の次元は二項係数、2行の長方形の次元はカタラン数である。</li>
                    <li><InlineMath math="S^{\lambda'} \cong S^{\lambda} \otimes \mathrm{sgn}" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
