import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig10_2_2 } from '../figures/Figures';

export default function SpectrumProperties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">有界作用素のスペクトルは、空でないコンパクト集合です。その大きさは、作用素のべきのノルムから計算できます。本節ではこれらの基本性質と、自己共役作用素のスペクトルの位置を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コンパクト性と非空性</h2>
            <p className="leading-relaxed">以下、<InlineMath math="X" /> は <InlineMath math="\{0\}" /> でない複素バナッハ空間です。</p>

            <ContentBox type="theorem" title="Theorem 10.2-1 (スペクトルは空でないコンパクト集合)">
                <p><InlineMath math="T \in B(X)" /> に対し、<InlineMath math="\sigma(T)" /> は空でないコンパクト集合で、<InlineMath math="\{|\lambda| \le \|T\|\}" /> に含まれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="|\lambda| > \|T\|" /> ならば <InlineMath math="T - \lambda = -\lambda(I - T/\lambda)" /> はノイマン級数で可逆である。また <InlineMath math="\rho(T)" /> は開なので、<InlineMath math="\sigma(T)" /> は有界閉集合である。空でないことを示す。<InlineMath math="\sigma(T) = \varnothing" /> とすると、任意の <InlineMath math="\varphi \in B(X)^\ast" /> に対し <InlineMath math="h(\lambda) = \varphi(R(\lambda))" /> は整関数である（Theorem 10.1-2）。<InlineMath math="|\lambda| > \|T\|" /> では</p>
                <BlockMath math="\|R(\lambda)\| \le \frac{1}{|\lambda| - \|T\|}" />
                <p>なので <InlineMath math="h" /> は有界で、無限遠で <InlineMath math="0" /> に収束する。リウヴィルの定理（3-2 複素解析I の Theorem 5.2-2）より <InlineMath math="h = 0" /> である。<InlineMath math="\varphi" /> は任意なので <InlineMath math="R(\lambda) = 0" /> となり、可逆性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">非空性は、複素数体の代数学の基本定理の無限次元版です。実数体では、回転行列のようにスペクトルが空になることがあります。</p>

            <ContentBox type="example" title="Example 10.2-1 (任意のコンパクト集合)">
                <p>空でないコンパクト集合 <InlineMath math="K \subset \mathbb{C}" /> の稠密な点列 <InlineMath math="(\lambda_n)" /> をとり、<InlineMath math="\ell^2" /> の対角作用素 <InlineMath math="Dx = (\lambda_nx_n)" /> を考える。<InlineMath math="\lambda_n" /> は固有値で、<InlineMath math="\lambda \notin K" /> では成分 <InlineMath math="1/(\lambda_n - \lambda)" /> が有界なので、<InlineMath math="\sigma(D) = K" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">スペクトル半径</h2>
            <p className="leading-relaxed">スペクトルがどこまで広がるかを表す量を導入します。</p>

            <ContentBox type="definition" title="Definition 10.2-1 (スペクトル半径)">
                <p><InlineMath math="T \in B(X)" /> の<b>スペクトル半径（spectral radius）</b>を次で定める。</p>
                <BlockMath math="r(T) = \max_{\lambda \in \sigma(T)} |\lambda|" />
            </ContentBox>

            <ContentBox type="example" title="Example 10.2-2 (べき零行列)">
                <p><InlineMath math="Te_2 = e_1" />、<InlineMath math="Te_1 = 0" /> では <InlineMath math="\sigma(T) = \{0\}" /> なので <InlineMath math="r(T) = 0" /> だが、<InlineMath math="\|T\| = 1" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">半径を、スペクトルを知らずに計算する公式があります。まず多項式の写像定理を準備します。</p>

            <ContentBox type="lemma" title="Lemma 10.2-1 (多項式のスペクトル写像定理)">
                <p>定数でない多項式 <InlineMath math="p" /> に対し、</p>
                <BlockMath math="\sigma(p(T)) = p(\sigma(T))" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mu \in \mathbb{C}" /> に対し <InlineMath math="\displaystyle p(z) - \mu = c\prod_j(z - z_j)" /> と因数分解すると <InlineMath math="\displaystyle p(T) - \mu = c\prod_j(T - z_j)" /> である。因子は互いに可換なので、積が可逆であることとすべての因子が可逆であることは同値である。よって <InlineMath math="\mu \in \sigma(p(T))" /> はある <InlineMath math="z_j \in \sigma(T)" /> と同値で、<InlineMath math="p(z_j) = \mu" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この補題を使って、半径の公式を証明します。</p>

            <ContentBox type="theorem" title="Theorem 10.2-2 (スペクトル半径公式)">
                <p><InlineMath math="T \in B(X)" /> に対し、次の極限が存在して等式が成り立つ。</p>
                <BlockMath math="r(T) = \lim_{n\to\infty} \|T^n\|^{1/n}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda \in \sigma(T)" /> ならば Lemma 10.2-1 より <InlineMath math="\lambda^n \in \sigma(T^n)" /> なので <InlineMath math="|\lambda|^n \le \|T^n\|" /> である。よって <InlineMath math="\displaystyle r(T) \le \liminf\|T^n\|^{1/n}" /> となる。</p>
                <p>次に <InlineMath math="\varphi \in B(X)^\ast" /> をとる。<InlineMath math="|\lambda| > \|T\|" /> では <InlineMath math="\displaystyle \varphi(R(\lambda)) = -\sum_n \varphi(T^n)/\lambda^{n+1}" /> である。左辺は <InlineMath math="|\lambda| > r(T)" /> で正則なので、ローラン展開の一意性（3-2 複素解析I の Theorem 6.1-1）により、この級数は <InlineMath math="|\lambda| > r(T)" /> で収束する。とくに <InlineMath math="\varphi(T^n/\lambda^{n+1}) \to 0" /> である。一様有界性原理（Corollary 4.3-2）より <InlineMath math="\|T^n\| \le C|\lambda|^{n+1}" /> となる定数 <InlineMath math="C" /> があるので、<InlineMath math="\displaystyle \limsup\|T^n\|^{1/n} \le |\lambda|" /> である。<InlineMath math="|\lambda| > r(T)" /> は任意なので、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 10.2-1" caption={<>スペクトル半径とスペクトル。一般の場合を示した。</>}>
                <Fig10_2_2 />
            </Figure>
            <p className="leading-relaxed">正規作用素では <InlineMath math="\|T^n\| = \|T\|^n" /> なので、半径はノルムに等しくなります。</p>

            <ContentBox type="corollary" title="Corollary 10.2-1 (正規作用素のスペクトル半径)">
                <p>ヒルベルト空間の正規作用素 <InlineMath math="T" /> に対し、</p>
                <BlockMath math="r(T) = \|T\|" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 8.3-2 より <InlineMath math="\|T^n\|^{1/n} = \|T\|" /> である。Theorem 10.2-2 を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">正規でない作用素では、半径とノルムが異なることがあります。</p>

            <ContentBox type="example" title="Example 10.2-3 (ヴォルテラ作用素)">
                <p>ヴォルテラ作用素 <InlineMath math="V" /> では <InlineMath math="\|V^n\| \le 1/(n-1)!" /> なので <InlineMath math="r(V) = 0" />、<InlineMath math="\sigma(V) = \{0\}" /> である。一方 <InlineMath math="\|V\| = 2/\pi" /> で、<InlineMath math="V" /> は正規でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">自己共役作用素のスペクトル</h2>
            <p className="leading-relaxed">ヒルベルト空間の正規作用素のスペクトルは、近似固有値で特徴づけられます。</p>

            <ContentBox type="theorem" title="Theorem 10.2-3 (近似固有値)">
                <p><InlineMath math="T" /> を正規作用素とする。<InlineMath math="\lambda \in \sigma(T)" /> であることは、単位ベクトルの列 <InlineMath math="(x_n)" /> で <InlineMath math="(T - \lambda)x_n \to 0" /> となるものがあることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>このような列がないことは、<InlineMath math="\|(T-\lambda)x\| \ge c\|x\|" /> となる <InlineMath math="c > 0" /> があることと同じである。<InlineMath math="T - \lambda" /> は正規なので、Proposition 8.3-1 よりこれは可逆性と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">自己共役作用素では、スペクトルの両端が2次形式の下限と上限になります。</p>

            <ContentBox type="theorem" title="Theorem 10.2-4 (自己共役作用素のスペクトルの位置)">
                <p><InlineMath math="A" /> を自己共役作用素とし、<InlineMath math="\displaystyle m = \inf_{\|x\|=1}\langle Ax,x\rangle" />、<InlineMath math="\displaystyle M = \sup_{\|x\|=1}\langle Ax,x\rangle" /> とする。このとき</p>
                <BlockMath math="\sigma(A) \subset [m, M]" />
                <p>であり、<InlineMath math="m, M \in \sigma(A)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>非実数の <InlineMath math="\lambda" /> は Theorem 8.2-3 より <InlineMath math="\rho(A)" /> に属する。実数 <InlineMath math="\lambda < m" /> では <InlineMath math="\langle(A-\lambda)x,x\rangle \ge (m-\lambda)\|x\|^2" /> より <InlineMath math="\|(A-\lambda)x\| \ge (m-\lambda)\|x\|" /> となり、可逆である。<InlineMath math="\lambda > M" /> も同様である。</p>
                <p><InlineMath math="m \in \sigma(A)" /> を示す。<InlineMath math="B = A - m \ge 0" /> とする。半正定値な形式 <InlineMath math="\langle Bx,y\rangle" /> のコーシー＝シュワルツの不等式を <InlineMath math="y = Bx" /> に使うと</p>
                <BlockMath math="\|Bx\|^4 \le \langle Bx,x\rangle\,\langle B^2x, Bx\rangle" />
                <p>で、右辺は <InlineMath math="\|B\|\,\|Bx\|^2\langle Bx,x\rangle" /> 以下である。よって <InlineMath math="\|Bx\|^2 \le \|B\|\langle Bx,x\rangle" /> となる。<InlineMath math="\langle Bx_n,x_n\rangle \to 0" /> となる単位ベクトルをとれば <InlineMath math="Bx_n \to 0" /> であり、Theorem 10.2-3 より <InlineMath math="0 \in \sigma(B)" /> である。<InlineMath math="M" /> については <InlineMath math="-A" /> に適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理から、正値性はスペクトルで判定できます。</p>

            <ContentBox type="example" title="Example 10.2-4 (正作用素)">
                <p>自己共役な <InlineMath math="A" /> について、<InlineMath math="A \ge 0" /> と <InlineMath math="\sigma(A) \subset [0, \infty)" /> は同値である。これは <InlineMath math="m = \min\sigma(A)" /> であることによる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="半径公式と収束の速さ">
                <p>半径公式は、反復 <InlineMath math="x_{n+1} = Tx_n + b" /> がすべての初期値で収束するための条件が <InlineMath math="r(T) < 1" /> であることを示します。ノルムが <InlineMath math="1" /> 以上でも、スペクトル半径が <InlineMath math="1" /> 未満なら、いずれは縮小します。数値線形代数の反復法の解析は、この事実に基づいています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§10.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有界作用素のスペクトルは空でないコンパクト集合である（Theorem 10.2-1）。</li>
                    <li>スペクトル半径は <InlineMath math="\displaystyle \lim\|T^n\|^{1/n}" /> に等しく、正規作用素ではノルムに等しい（Theorem 10.2-2、Corollary 10.2-1）。</li>
                    <li>自己共役作用素のスペクトルは <InlineMath math="[m,M]" /> に含まれ、両端はスペクトルに属する（Theorem 10.2-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
