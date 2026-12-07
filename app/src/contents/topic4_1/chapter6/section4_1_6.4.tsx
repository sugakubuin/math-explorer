import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function OrthogonalityAndComplement() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">内積があると「直交する」という言葉が使えます。直交する方向への分解は、問題を独立な成分に分ける基本的な手段です。本節では直交と直交補空間を定義し、その基本性質を確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">直交性</h2>
            <p className="leading-relaxed">2つのベクトルの内積が <InlineMath math="0" /> であることを、直交と呼びます。</p>

            <ContentBox type="definition" title="Definition 6.4-1 (直交と直交補空間)">
                <p>内積空間 <InlineMath math="H" /> の元 <InlineMath math="x, y" /> が</p>
                <BlockMath math="\langle x,y\rangle = 0" />
                <p>を満たすとき、<InlineMath math="x" /> と <InlineMath math="y" /> は<b>直交（orthogonal）</b>するといい、<InlineMath math="x \perp y" /> と書く。部分集合 <InlineMath math="M \subset H" /> に対し</p>
                <BlockMath math="M^\perp = \{ x \in H \mid \langle x, m\rangle = 0 \ (m \in M) \}" />
                <p>を <InlineMath math="M" /> の<b>直交補空間（orthogonal complement）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.4-1 (偶関数と奇関数)">
                <p><InlineMath math="L^2(-1,1)" /> で、偶関数 <InlineMath math="f" /> と奇関数 <InlineMath math="g" /> は、<InlineMath math="f\overline{g}" /> が奇関数なので <InlineMath math="\displaystyle \int_{-1}^1 f\overline{g} = 0" /> となり直交する。偶関数全体の直交補空間は奇関数全体である。実際、<InlineMath math="h \in M^\perp" /> を偶部分と奇部分に分けると、偶部分は <InlineMath math="M" /> の元で自分自身と直交するので <InlineMath math="0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">直交するベクトルの和の長さは、ピタゴラスの定理をくり返して計算できます。</p>

            <ContentBox type="proposition" title="Proposition 6.4-1 (直交系の和)">
                <p>互いに直交する <InlineMath math="x_1, \ldots, x_n" /> に対して、次が成り立つ。</p>
                <BlockMath math="\Bigl\|\sum_{k=1}^n x_k\Bigr\|^2 = \sum_{k=1}^n \|x_k\|^2" />
                <p>とくに、<InlineMath math="0" /> でない直交するベクトルは1次独立である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>内積を展開すると、<InlineMath math="j \ne k" /> の項は <InlineMath math="0" /> になる。<InlineMath math="\displaystyle \sum c_k x_k = 0" /> ならば <InlineMath math="\displaystyle \sum |c_k|^2\|x_k\|^2 = 0" /> より、すべての <InlineMath math="c_k = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">完備性があれば、無限個の直交するベクトルの和も扱えます。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (直交級数の収束)">
                <p>ヒルベルト空間の互いに直交する点列 <InlineMath math="(x_k)" /> について、級数 <InlineMath math="\displaystyle \sum x_k" /> が収束することと <InlineMath math="\displaystyle \sum \|x_k\|^2 < \infty" /> は同値である。このとき</p>
                <BlockMath math="\|\sum x_k\|^2 = \sum\|x_k\|^2" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s_n" /> を部分和とすると、Proposition 6.4-1 より <InlineMath math="m > n" /> で <InlineMath math="\displaystyle \|s_m - s_n\|^2 = \sum_{k=n+1}^m\|x_k\|^2" /> である。よって <InlineMath math="(s_n)" /> がコーシー列であることと <InlineMath math="\displaystyle \sum\|x_k\|^2 < \infty" /> は同値で、完備性から前半を得る。後半は <InlineMath math="\displaystyle \|s_n\|^2 = \sum_{k\le n}\|x_k\|^2" /> の極限をとる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ノルムの和が発散しても、直交級数は収束することがあります。</p>

            <ContentBox type="example" title="Example 6.4-2 (絶対収束しないが収束する級数)">
                <p><InlineMath math="\ell^2" /> で <InlineMath math="x_k = e_k/k" /> とする。<InlineMath math="\displaystyle \sum\|x_k\| = \sum 1/k = \infty" /> だが <InlineMath math="\displaystyle \sum\|x_k\|^2 < \infty" /> なので、<InlineMath math="\displaystyle \sum x_k" /> は収束し、和は <InlineMath math="(1, 1/2, 1/3, \ldots)" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">直交補空間の性質</h2>
            <p className="leading-relaxed">直交補空間は、もとの集合がどんな形でも、閉部分空間になります。</p>

            <ContentBox type="proposition" title="Proposition 6.4-2 (直交補空間の閉性)">
                <p>部分集合 <InlineMath math="M, N \subset H" /> に対して次が成り立つ。</p>
                <p>(1) <InlineMath math="M^\perp" /> は閉部分空間である。</p>
                <p>(2) <InlineMath math="M \subset N" /> ならば</p>
                <BlockMath math="N^\perp \subset M^\perp" />
                <p>である。</p>
                <p>(3) <InlineMath math="M" /> の張る部分空間の閉包を <InlineMath math="E" /> とすると</p>
                <BlockMath math="M^\perp = E^\perp" />
                <p>である。</p>
                <p>(4)</p>
                <BlockMath math="M \cap M^\perp \subset \{0\}" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\displaystyle M^\perp = \bigcap_{m \in M}\{x \mid \langle x, m\rangle = 0\}" /> で、内積の連続性（Corollary 6.2-1）より各集合は閉部分空間である。(2) は定義による。(3) <InlineMath math="M \subset E" /> より <InlineMath math="E^\perp \subset M^\perp" /> である。<InlineMath math="x \in M^\perp" /> は、内積の線形性と連続性により <InlineMath math="E" /> の元とも直交する。(4) <InlineMath math="x \in M \cap M^\perp" /> ならば <InlineMath math="\langle x,x\rangle = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="(M^\perp)^\perp" /> は <InlineMath math="M" /> を含む閉部分空間です。ヒルベルト空間では、これが <InlineMath math="M" /> の張る閉部分空間に一致することを 7.2 節で示します。完備性がないと成り立たない場合があります。</p>

            <ContentBox type="example" title="Example 6.4-3 (完備でないと破れる例)">
                <p><InlineMath math="V = c_{00}" /> に <InlineMath math="\ell^2" /> の内積を与え、<InlineMath math="\displaystyle M = \{x \in V \mid \sum_n x_n / n = 0\}" /> とする。<InlineMath math="M" /> は有界汎関数の核なので閉部分空間で、<InlineMath math="M \ne V" /> である。<InlineMath math="y \in V" /> が <InlineMath math="M" /> と直交するとする。<InlineMath math="e_1 - ke_k" /> は <InlineMath math="M" /> に属するので <InlineMath math="y_1 = k\,y_k" />（<InlineMath math="\langle e_1 - ke_k, y\rangle = 0" /> の複素共役をとる）、すなわち <InlineMath math="y_k = y_1/k" /> となる。<InlineMath math="y" /> は有限個を除き <InlineMath math="0" /> なので <InlineMath math="y = 0" /> である。よって <InlineMath math="M^\perp = \{0\}" />、<InlineMath math="(M^\perp)^\perp = V \ne M" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">直交の考え方は、有限次元ではグラム＝シュミットの方法として使いました。無限次元でも同じ手順で直交系が作れます。</p>

            <ContentBox type="example" title="Example 6.4-4 (多項式の直交化)">
                <p><InlineMath math="L^2(-1,1)" /> で <InlineMath math="1, t, t^2" /> を直交化する。<InlineMath math="1" /> と <InlineMath math="t" /> は直交し、<InlineMath math="t^2" /> から <InlineMath math="1" /> 方向の成分 <InlineMath math="\langle t^2, 1\rangle/\|1\|^2 = 1/3" /> を引くと <InlineMath math="t^2 - 1/3" /> を得る。これらはルジャンドル多項式の定数倍である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="直交分解の意味">
                <p>フーリエ解析で信号を周波数に分けること、統計学の最小2乗法で観測値を説明できる部分と残差に分けることは、どちらも直交分解です。その分解が常にできることを保証するのが、次章の射影定理です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>内積が <InlineMath math="0" /> のとき直交といい、<InlineMath math="M^\perp" /> は <InlineMath math="M" /> のすべてと直交する元の全体である（Definition 6.4-1）。</li>
                    <li>直交級数の収束は <InlineMath math="\displaystyle \sum\|x_k\|^2 < \infty" /> で判定できる（Theorem 6.4-1）。</li>
                    <li>直交補空間は常に閉部分空間である（Proposition 6.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
