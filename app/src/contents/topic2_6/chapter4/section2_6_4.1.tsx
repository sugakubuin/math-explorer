import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_1_1 } from '../figures/Figures';

export default function CharacteristicEquation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 3 では、<InlineMath math="n" /> 階斉次線形方程式の解空間が <InlineMath math="n" /> 次元であり、基本解系を一つ見つければすべての解が得られることを学びました。しかし、基本解系を具体的に求める一般的な方法はありません。Chapter 4 では係数が定数の場合に限ることで、基本解系を代数方程式の根から完全に構成します。本節ではまず、指数関数を代入するという発想から特性方程式を導き、根がすべて相異なる実数の場合を扱います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">定数係数斉次方程式</h2>

            <p>
                ばね・おもり系や電気回路のように、系の性質が時間とともに変わらない場合、方程式の係数は定数になります。
            </p>

            <ContentBox type="definition" title="Definition 4.1-1 (定数係数斉次線形方程式)">
                <p>実数 <InlineMath math="a_0, \ldots, a_n" />（<InlineMath math="a_n \neq 0" />）を係数とする方程式</p>
                <BlockMath math="a_ny^{(n)} + a_{n-1}y^{(n-1)} + \cdots + a_1y' + a_0y = 0" />
                <p className="mt-2">を<b><InlineMath math="n" /> 階定数係数斉次線形方程式（homogeneous linear equation with constant coefficients）</b>という。微分作用素 <InlineMath math="D = d/dx" /> を用いて <InlineMath math="D^k y = y^{(k)}" /> と書き、多項式 <InlineMath math="p(\lambda) = a_n\lambda^n + \cdots + a_1\lambda + a_0" /> に対し</p>
                <BlockMath math="p(D) = a_nD^n + \cdots + a_1D + a_0" />
                <p className="mt-2">と定めると、方程式は <InlineMath math="p(D)y = 0" /> と表せる。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (微分作用素の因数分解)">
                <p><InlineMath math="y'' - 3y' + 2y = 0" /> は <InlineMath math="(D^2 - 3D + 2)y = 0" /> と書ける。<InlineMath math="(D - 1)(D - 2)y" /> を計算すると</p>
                <BlockMath math="\begin{aligned} (D - 1)(y' - 2y) &= (y'' - 2y') - (y' - 2y) \\ &= y'' - 3y' + 2y \end{aligned}" />
                <p className="mt-2">となり、<InlineMath math="\lambda^2 - 3\lambda + 2 = (\lambda - 1)(\lambda - 2)" /> と同じように因数分解できる。<InlineMath math="(D - 2)(D - 1)y" /> も同じ結果になるので、因数の順序は入れ替えてよい。一般に、定数係数の微分作用素の積は多項式の積と同じ規則に従う。</p>

            </ContentBox>

            <p>
                定数係数の方程式については、解の存在範囲や滑らかさについて心配する必要がありません。
            </p>

            <ContentBox type="remark" title="解は実数全体で存在し何回でも微分できる">
                <p><InlineMath math="a_n" /> で割れば係数は定数関数であり、<InlineMath math="\mathbb{R}" /> 全体で連続です。したがって Corollary 3.4-2 により、任意の初期条件に対して解が <InlineMath math="\mathbb{R}" /> 全体でただ一つ存在し、解空間は <InlineMath math="n" /> 次元です（Theorem 3.1-2）。さらに、解 <InlineMath math="y" /> について <InlineMath math="y^{(n)}" /> は <InlineMath math="y, \ldots, y^{(n-1)}" /> の定数係数の線形結合なので微分可能であり、これを繰り返すと <InlineMath math="y" /> は何回でも微分できることがわかります。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数関数解と特性方程式</h2>

            <p>
                指数関数 <InlineMath math="e^{\lambda x}" /> は、微分すると <InlineMath math="\lambda" /> 倍になるだけです。したがって <InlineMath math="p(D)" /> を作用させても、指数関数に定数が掛かるだけで済むはずです。その定数を表す多項式に名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 4.1-2 (特性多項式と特性根)">
                <p><InlineMath math="p(D)y = 0" /> に対し、多項式 <InlineMath math="p(\lambda) = a_n\lambda^n + \cdots + a_1\lambda + a_0" /> を<b>特性多項式（characteristic polynomial）</b>、方程式 <InlineMath math="p(\lambda) = 0" /> を<b>特性方程式（characteristic equation）</b>、その根を<b>特性根（characteristic root）</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (3階方程式の特性多項式)">
                <p><InlineMath math="y''' - 6y'' + 11y' - 6y = 0" /> の特性多項式は <InlineMath math="p(\lambda) = \lambda^3 - 6\lambda^2 + 11\lambda - 6" /> である。<InlineMath math="p(1) = 1 - 6 + 11 - 6 = 0" /> より <InlineMath math="\lambda - 1" /> で割り切れ、</p>
                <BlockMath math="\begin{aligned} p(\lambda) &= (\lambda - 1)(\lambda^2 - 5\lambda + 6) \\ &= (\lambda - 1)(\lambda - 2)(\lambda - 3) \end{aligned}" />
                <p className="mt-2">と因数分解できる。特性根は <InlineMath math="1, 2, 3" /> である。</p>

            </ContentBox>

            <p>
                特性多項式が微分方程式の解とどう関わるかを、指数関数への作用として表します。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (指数関数への作用)">
                <p>実数 <InlineMath math="\lambda" /> に対し</p>
                <BlockMath math="p(D)e^{\lambda x} = p(\lambda)e^{\lambda x}" />
                <p className="mt-2">が成り立つ。特に、<InlineMath math="e^{\lambda x}" /> が <InlineMath math="p(D)y = 0" /> の解であることと、<InlineMath math="\lambda" /> が特性根であることは同値である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k" /> についての帰納法で <InlineMath math="D^ke^{\lambda x} = \lambda^ke^{\lambda x}" /> を示す。<InlineMath math="k = 0" /> では明らかであり、<InlineMath math="k" /> で成り立てば <InlineMath math="D^{k+1}e^{\lambda x} = D(\lambda^ke^{\lambda x}) = \lambda^{k+1}e^{\lambda x}" /> である。これに <InlineMath math="a_k" /> を掛けて足し合わせると</p>
                <BlockMath math="p(D)e^{\lambda x} = \sum_{k=0}^{n}a_k\lambda^ke^{\lambda x} = p(\lambda)e^{\lambda x}" />
                <p className="mt-2">を得る。<InlineMath math="e^{\lambda x} \neq 0" /> であるから、<InlineMath math="p(D)e^{\lambda x} = 0" /> であることは <InlineMath math="p(\lambda) = 0" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題により、微分方程式を解く問題の一部が、代数方程式の根を求める問題に置き換わりました。直接代入しても確かめておきましょう。
            </p>

            <ContentBox type="example" title="Example 4.1-3 (代入による確認)">
                <p><InlineMath math="y'' - 3y' + 2y = 0" /> の特性多項式は <InlineMath math="p(\lambda) = \lambda^2 - 3\lambda + 2" /> であり、<InlineMath math="p(2) = 4 - 6 + 2 = 0" /> である。<InlineMath math="y = e^{2x}" /> を直接代入すると</p>
                <BlockMath math="4e^{2x} - 3 \cdot 2e^{2x} + 2e^{2x} = (4 - 6 + 2)e^{2x} = 0" />
                <p className="mt-2">となり、<InlineMath math="p(2)e^{2x}" /> に一致する。一方 <InlineMath math="p(3) = 2 \neq 0" /> なので、<InlineMath math="e^{3x}" /> は解でない。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">実数単根の場合</h2>

            <p>
                特性方程式が <InlineMath math="n" /> 個の相異なる実数根をもてば、Proposition 4.1-1 から <InlineMath math="n" /> 個の解が得られます。それらが一次独立であることを、ロンスキアンで確かめます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (相異なる実数根の場合の基本解系)">
                <p>特性方程式が相異なる <InlineMath math="n" /> 個の実数根 <InlineMath math="\lambda_1, \ldots, \lambda_n" /> をもつとき、<InlineMath math="\{e^{\lambda_1x}, \ldots, e^{\lambda_nx}\}" /> は <InlineMath math="p(D)y = 0" /> の基本解系である。したがって一般解は</p>
                <BlockMath math="y = c_1e^{\lambda_1x} + \cdots + c_ne^{\lambda_nx}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 4.1-1 より、各 <InlineMath math="e^{\lambda_kx}" /> は解である。<InlineMath math="(e^{\lambda_kx})^{(j)} = \lambda_k^je^{\lambda_kx}" /> であるから、<InlineMath math="x = 0" /> でのロンスキアンは</p>
                <BlockMath math="W(0) = \det\begin{pmatrix} 1 & \cdots & 1 \\ \lambda_1 & \cdots & \lambda_n \\ \vdots & & \vdots \\ \lambda_1^{n-1} & \cdots & \lambda_n^{n-1} \end{pmatrix} = \prod_{1 \leq i < j \leq n}(\lambda_j - \lambda_i)" />
                <p className="mt-2">となる。これはヴァンデルモンドの行列式であり、根が相異なるので 0 でない。Theorem 3.2-1 より <InlineMath math="e^{\lambda_1x}, \ldots, e^{\lambda_nx}" /> は一次独立であり、<InlineMath math="n" /> 個あるので基本解系である。一般解の形は Theorem 3.2-3 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.1-1" caption={<>実数根 <InlineMath math="\lambda" /> に対する解 <InlineMath math="e^{\lambda x}" /> の挙動。<InlineMath math="\lambda>0" /> で増大し、<InlineMath math="\lambda<0" /> で減衰する。</>}>
                <Fig4_1_1 />
            </Figure>

            <p>
                基本解系がわかれば、初期値問題は係数を決める連立1次方程式に帰着します。
            </p>

            <ContentBox type="example" title="Example 4.1-4 (3階の初期値問題)">
                <p><InlineMath math="y''' - 6y'' + 11y' - 6y = 0" />、<InlineMath math="y(0) = 0" />、<InlineMath math="y'(0) = 0" />、<InlineMath math="y''(0) = 2" /> を解く。Example 4.1-2 と Theorem 4.1-1 より一般解は <InlineMath math="y = c_1e^x + c_2e^{2x} + c_3e^{3x}" /> である。初期条件から</p>
                <BlockMath math="\begin{aligned} c_1 + c_2 + c_3 &= 0, \quad c_1 + 2c_2 + 3c_3 = 0, \\ c_1 + 4c_2 + 9c_3 &= 2 \end{aligned}" />
                <p className="mt-2">を得る。第2式から第1式を引くと <InlineMath math="c_2 + 2c_3 = 0" />、第3式から第2式を引いて2で割ると <InlineMath math="c_2 + 3c_3 = 1" /> となる。この2式から <InlineMath math="c_3 = 1" />、<InlineMath math="c_2 = -2" /> であり、第1式から <InlineMath math="c_1 = 1" /> である。よって</p>
                <BlockMath math="y = e^x - 2e^{2x} + e^{3x} = e^x(e^x - 1)^2" />
                <p className="mt-2">である。検算すると <InlineMath math="y(0) = 0" />、<InlineMath math="y'(0) = 1 - 4 + 3 = 0" />、<InlineMath math="y''(0) = 1 - 8 + 9 = 2" /> となる。</p>

            </ContentBox>

            <p>
                ヴァンデルモンドの行列式は、根が近いときの振る舞いについても示唆を与えます。
            </p>

            <ContentBox type="remark" title="根が近いときの注意">
                <p>ヴァンデルモンドの行列式 <InlineMath math="\displaystyle \prod_{i < j}(\lambda_j - \lambda_i)" /> は、根どうしが近いと 0 に近くなります。このとき基本解系は一次独立ではあるものの「ほとんど従属」になり、初期条件から係数を求める連立方程式は数値的に不安定になります。根が完全に一致する極限では <InlineMath math="e^{\lambda x}" /> が一つ足りなくなり、別の解が必要になります。それが次の §4.2 で扱う重根の場合です。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「特性方程式と実数単根の場合」の内容を、次にまとめます。続く §4.2 では「重根の場合」に進みます。
            </p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>定数係数の方程式は微分作用素の多項式を用いて <InlineMath math="p(D)y = 0" /> と書け、解は <InlineMath math="\mathbb{R}" /> 全体で存在する。</li>
                    <li><InlineMath math="p(D)e^{\lambda x} = p(\lambda)e^{\lambda x}" /> であり、<InlineMath math="e^{\lambda x}" /> が解であることと <InlineMath math="\lambda" /> が特性根であることは同値である（Proposition 4.1-1）。</li>
                    <li>特性方程式が相異なる実数根 <InlineMath math="\lambda_1, \ldots, \lambda_n" /> をもてば、<InlineMath math="e^{\lambda_kx}" /> たちが基本解系をなす（Theorem 4.1-1）。</li>
                    <li>独立性はヴァンデルモンドの行列式が 0 でないことから従う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
