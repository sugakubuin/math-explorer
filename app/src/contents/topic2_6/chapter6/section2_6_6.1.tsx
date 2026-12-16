import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MatrixFormOfSystems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                これまでは未知関数が一つの方程式を扱ってきました。しかし、複数の量が互いに影響し合いながら変化する現象、たとえば連成振動や化学反応、生物の個体数の相互作用を記述するには、未知関数が複数ある連立微分方程式が必要です。Chapter 6 では、連立線形方程式を行列とベクトルで表し、線形代数の道具で解きます。本節では行列形式への書き換えと、解の構造に関する基本定理を扱います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">1階連立線形方程式系</h2>

            <p>
                <InlineMath math="n" /> 個の未知関数を縦に並べたベクトルを考えると、連立線形方程式は行列とベクトルの積を使って一つの式にまとまります。
            </p>

            <ContentBox type="definition" title="Definition 6.1-1 (1階連立線形方程式系)">
                <p><InlineMath math="I" /> を区間とし、<InlineMath math="n \times n" /> 行列値関数 <InlineMath math="A(x)" /> とベクトル値関数 <InlineMath math="\boldsymbol{b}(x)" /> の各成分は <InlineMath math="I" /> 上で連続とする。未知のベクトル値関数 <InlineMath math="\boldsymbol{y}(x) = (y_1(x), \ldots, y_n(x))^\top" /> についての方程式</p>
                <BlockMath math="\boldsymbol{y}' = A(x)\boldsymbol{y} + \boldsymbol{b}(x)" />
                <p className="mt-2">を<b>1階連立線形方程式系（system of first-order linear equations）</b>という。ここで <InlineMath math="\boldsymbol{y}'" /> は成分ごとの導関数である。<InlineMath math="\boldsymbol{b}" /> が恒等的に <InlineMath math="\boldsymbol{0}" /> のとき<b>斉次</b>、そうでないとき<b>非斉次</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (2元の連立方程式)">
                <p>連立方程式 <InlineMath math="y_1' = y_2" />、<InlineMath math="y_2' = -y_1" /> は</p>
                <BlockMath math="\begin{pmatrix} y_1 \\ y_2 \end{pmatrix}' = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}\begin{pmatrix} y_1 \\ y_2 \end{pmatrix}" />
                <p className="mt-2">と書ける斉次の連立線形方程式系である。<InlineMath math="\boldsymbol{y} = (\cos x, -\sin x)^\top" /> とすると <InlineMath math="y_1' = -\sin x = y_2" />、<InlineMath math="y_2' = -\cos x = -y_1" /> となるので、これは解である。</p>

            </ContentBox>

            <p>
                Theorem 3.4-2 により、連立線形方程式系の初期値問題は、係数が連続な区間全体でただ一つの解をもちます。また、<InlineMath math="n" /> 階の線形方程式は、§3.4 で見たように連立系に書き換えられます。この対応を命題として明示しておきます。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 6.1-1 (<InlineMath math="n" /> 階方程式と連立系の対応)</span>}>
                <p><InlineMath math="n" /> 階線形方程式 <InlineMath math="y^{(n)} + p_{n-1}(x)y^{(n-1)} + \cdots + p_0(x)y = q(x)" /> に対し、</p>
                <BlockMath math="A(x) = \begin{pmatrix} 0 & 1 & & \\ & \ddots & \ddots & \\ & & 0 & 1 \\ -p_0 & -p_1 & \cdots & -p_{n-1} \end{pmatrix}, \quad \boldsymbol{b}(x) = \begin{pmatrix} 0 \\ \vdots \\ 0 \\ q \end{pmatrix}" />
                <p className="mt-2">とおく（<InlineMath math="A" /> の空欄は 0）。この <InlineMath math="A" /> を<b>同伴行列（companion matrix）</b>という。<InlineMath math="y" /> が <InlineMath math="n" /> 階方程式の解ならば <InlineMath math="\boldsymbol{y} = (y, y', \ldots, y^{(n-1)})^\top" /> は <InlineMath math="\boldsymbol{y}' = A\boldsymbol{y} + \boldsymbol{b}" /> の解であり、逆に <InlineMath math="\boldsymbol{y}" /> が連立系の解ならば、その第1成分は <InlineMath math="n" /> 階方程式の解である。この対応は解どうしの一対一対応である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\boldsymbol{y} = (y, y', \ldots, y^{(n-1)})^\top" /> とすると、連立系の第 <InlineMath math="k" /> 行（<InlineMath math="k \leq n - 1" />）は <InlineMath math="(y^{(k-1)})' = y^{(k)}" /> という自明な式であり、第 <InlineMath math="n" /> 行は <InlineMath math="(y^{(n-1)})' = q - p_0y - \cdots - p_{n-1}y^{(n-1)}" />、すなわちもとの <InlineMath math="n" /> 階方程式である。</p>
                <p className="mt-2">逆に <InlineMath math="\boldsymbol{y} = (Y_1, \ldots, Y_n)^\top" /> が連立系の解ならば、第1行から第 <InlineMath math="n - 1" /> 行より <InlineMath math="Y_2 = Y_1'" />、<InlineMath math="Y_3 = Y_2' = Y_1''" />、…、<InlineMath math="Y_n = Y_1^{(n-1)}" /> であり、第 <InlineMath math="n" /> 行は <InlineMath math="Y_1" /> が <InlineMath math="n" /> 階方程式をみたすことを意味する。二つの対応 <InlineMath math="y \mapsto (y, \ldots, y^{(n-1)})^\top" /> と <InlineMath math="\boldsymbol{y} \mapsto Y_1" /> は互いに逆なので、一対一対応である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題により、1本の <InlineMath math="n" /> 階方程式の理論と、<InlineMath math="n" /> 本の1階方程式からなる連立系の理論は、同じものの二つの見方になります。具体的に書き換えてみましょう。
            </p>

            <ContentBox type="example" title="Example 6.1-2 (2階方程式の書き換え)">
                <p><InlineMath math="y'' - y' - 2y = e^x" /> は <InlineMath math="y'' = 2y + y' + e^x" /> と書けるので、<InlineMath math="u_1 = y" />、<InlineMath math="u_2 = y'" /> とおくと</p>
                <BlockMath math="\begin{pmatrix} u_1 \\ u_2 \end{pmatrix}' = \begin{pmatrix} 0 & 1 \\ 2 & 1 \end{pmatrix}\begin{pmatrix} u_1 \\ u_2 \end{pmatrix} + \begin{pmatrix} 0 \\ e^x \end{pmatrix}" />
                <p className="mt-2">となる。同伴行列の固有多項式は <InlineMath math="\det(\lambda I - A) = \lambda(\lambda - 1) - 2 = \lambda^2 - \lambda - 2" /> であり、もとの方程式の特性多項式と一致する。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">解空間と基本解行列</h2>

            <p>
                §3.1 で <InlineMath math="n" /> 階方程式について示した解空間の構造は、連立系でも同じように成り立ちます。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-1 (斉次連立系の解空間)">
                <p>斉次連立系 <InlineMath math="\boldsymbol{y}' = A(x)\boldsymbol{y}" /> の <InlineMath math="I" /> 上の解全体を <InlineMath math="S" /> とし、<InlineMath math="x_0 \in I" /> とする。写像 <InlineMath math="\boldsymbol{y} \mapsto \boldsymbol{y}(x_0)" /> は <InlineMath math="S" /> から <InlineMath math="\mathbb{R}^n" /> への線形同型写像である。特に <InlineMath math="S" /> は <InlineMath math="n" /> 次元の実ベクトル空間である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>解の線形結合が解であることは、<InlineMath math="(c_1\boldsymbol{y}_1 + c_2\boldsymbol{y}_2)' = A(c_1\boldsymbol{y}_1 + c_2\boldsymbol{y}_2)" /> からわかるので、<InlineMath math="S" /> はベクトル空間であり、写像は線形である。<InlineMath math="\boldsymbol{y}(x_0) = \boldsymbol{0}" /> ならば、<InlineMath math="\boldsymbol{y}" /> と <InlineMath math="\boldsymbol{0}" /> は同じ初期値問題の解なので、Theorem 3.4-2 の一意性より <InlineMath math="\boldsymbol{y} = \boldsymbol{0}" /> であり、写像は単射である。任意の <InlineMath math="\boldsymbol{c} \in \mathbb{R}^n" /> に対し、Theorem 3.4-2 の存在定理より <InlineMath math="\boldsymbol{y}(x_0) = \boldsymbol{c}" /> をみたす解が <InlineMath math="I" /> 全体で存在するので、全射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="n" /> 個の一次独立な解をまとめて扱うには、それらを列に並べた行列を考えるのが便利です。
            </p>

            <ContentBox type="definition" title="Definition 6.1-2 (基本解行列)">
                <p>斉次連立系 <InlineMath math="\boldsymbol{y}' = A(x)\boldsymbol{y}" /> の <InlineMath math="n" /> 個の一次独立な解 <InlineMath math="\boldsymbol{\phi}_1, \ldots, \boldsymbol{\phi}_n" /> を列に並べた行列値関数</p>
                <BlockMath math="\Phi(x) = \bigl(\boldsymbol{\phi}_1(x) \ \cdots \ \boldsymbol{\phi}_n(x)\bigr)" />
                <p className="mt-2">を<b>基本解行列（fundamental matrix）</b>という。各列が解であることは、行列の方程式 <InlineMath math="\Phi' = A(x)\Phi" /> と同値である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 6.1-3 (基本解行列の例)">
                <p>Example 6.1-1 の連立系 <InlineMath math="y_1' = y_2" />、<InlineMath math="y_2' = -y_1" /> では、<InlineMath math="(\cos x, -\sin x)^\top" /> に加えて <InlineMath math="(\sin x, \cos x)^\top" /> も解である（<InlineMath math="(\sin x)' = \cos x" />、<InlineMath math="(\cos x)' = -\sin x" />）。<InlineMath math="x = 0" /> での値 <InlineMath math="(1, 0)^\top" />、<InlineMath math="(0, 1)^\top" /> は一次独立なので、Theorem 6.1-1 より二つの解は一次独立であり</p>
                <BlockMath math="\Phi(x) = \begin{pmatrix} \cos x & \sin x \\ -\sin x & \cos x \end{pmatrix}" />
                <p className="mt-2">は基本解行列である。<InlineMath math="\det\Phi(x) = \cos^2 x + \sin^2 x = 1" /> である。</p>

            </ContentBox>

            <p>
                Example 6.1-3 では <InlineMath math="\det\Phi" /> が定数でした。一般に <InlineMath math="\det\Phi" /> の変化は、行列 <InlineMath math="A" /> の跡だけで決まります。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-2 (リウヴィルの公式と基本解行列)">
                <p><InlineMath math="\Phi(x)" /> を、各列が斉次連立系 <InlineMath math="\boldsymbol{y}' = A(x)\boldsymbol{y}" /> の解である <InlineMath math="n \times n" /> 行列値関数とする。<InlineMath math="x_0 \in I" /> に対し</p>
                <BlockMath math="\det\Phi(x) = \det\Phi(x_0)\exp\left(\int_{x_0}^{x}\operatorname{tr}A(t)\,dt\right)" />
                <p className="mt-2">が成り立つ（<b>リウヴィルの公式</b>）。したがって、<InlineMath math="\Phi" /> の列が一次独立であることと、ある点で（どの点でも）<InlineMath math="\det\Phi \neq 0" /> であることは同値である。<InlineMath math="\Phi" /> が基本解行列ならば、斉次連立系の任意の解はある定数ベクトル <InlineMath math="\boldsymbol{c}" /> を用いて <InlineMath math="\boldsymbol{y} = \Phi(x)\boldsymbol{c}" /> とただ一通りに書ける。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Phi" /> の第 <InlineMath math="i" /> 行を <InlineMath math="\boldsymbol{\rho}_i" /> とすると、<InlineMath math="\Phi' = A\Phi" /> より <InlineMath math="\displaystyle \boldsymbol{\rho}_i' = \sum_ja_{ij}\boldsymbol{\rho}_j" /> である。Theorem 3.2-2 の証明と同様に、行列式を行ごとに微分すると</p>
                <BlockMath math="\begin{aligned} (\det\Phi)' &= \sum_{i=1}^{n}\det(\boldsymbol{\rho}_1, \ldots, \boldsymbol{\rho}_i', \ldots, \boldsymbol{\rho}_n) \\ &= \sum_{i=1}^{n}\sum_{j=1}^{n}a_{ij}\det(\boldsymbol{\rho}_1, \ldots, \underset{i}{\boldsymbol{\rho}_j}, \ldots, \boldsymbol{\rho}_n) \end{aligned}" />
                <p className="mt-2">となる。<InlineMath math="j \neq i" /> の項は同じ行を二つ含むので 0 であり、<InlineMath math="\displaystyle (\det\Phi)' = (\sum_ia_{ii})\det\Phi = \operatorname{tr}A \cdot \det\Phi" /> を得る。これは <InlineMath math="\det\Phi" /> についての1階斉次線形方程式なので、Proposition 1.2-1 より公式が従う。</p>
                <p className="mt-2">Theorem 6.1-1 の同型写像（基準点 <InlineMath math="x_0" />）により、<InlineMath math="\Phi" /> の列が解として一次独立であることは、<InlineMath math="\Phi(x_0)" /> の列がベクトルとして一次独立であること、すなわち <InlineMath math="\det\Phi(x_0) \neq 0" /> と同値である。公式より、これは <InlineMath math="\det\Phi" /> がどの点でも 0 でないことと同値である。最後に、基本解行列の列は <InlineMath math="n" /> 次元の解空間 <InlineMath math="S" /> の基底なので、任意の解は <InlineMath math="\displaystyle \sum_kc_k\boldsymbol{\phi}_k = \Phi\boldsymbol{c}" /> とただ一通りに書ける。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この公式は、§3.2 のアーベルの公式を連立系に一般化したものになっています。
            </p>

            <ContentBox type="remark" title="アーベルの公式との関係">
                <p>Proposition 6.1-1 の同伴行列の跡は <InlineMath math="-p_{n-1}" /> です。また <InlineMath math="n" /> 階方程式の解 <InlineMath math="\phi_1, \ldots, \phi_n" /> から作った連立系の解 <InlineMath math="(\phi_k, \phi_k', \ldots, \phi_k^{(n-1)})^\top" /> を並べた行列の行列式は、ちょうどロンスキアンです。したがってリウヴィルの公式は、<InlineMath math="n" /> 階方程式に対しては <InlineMath math="\displaystyle W(x) = W(x_0)\exp(-\int_{x_0}^x p_{n-1})" /> となり、Theorem 3.2-2 のアーベルの公式に一致します。幾何学的には、<InlineMath math="\det\Phi" /> は解の作る平行体の体積であり、<InlineMath math="\operatorname{tr}A" /> はその体積の変化率を表しています。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非斉次系と定数変化法</h2>

            <p>
                非斉次系の特殊解も、§3.3 や §5.3 と同じく定数変化法で求められます。連立系では、基本解行列の逆行列を使うと公式がとても簡潔になります。
            </p>

            <ContentBox type="theorem" title="Theorem 6.1-3 (非斉次系の定数変化法)">
                <p><InlineMath math="\Phi" /> を斉次連立系 <InlineMath math="\boldsymbol{y}' = A(x)\boldsymbol{y}" /> の基本解行列とし、<InlineMath math="x_0 \in I" /> とする。</p>
                <BlockMath math="\boldsymbol{y}_p(x) = \Phi(x)\int_{x_0}^{x}\Phi(t)^{-1}\boldsymbol{b}(t)\,dt" />
                <p className="mt-2">は非斉次系 <InlineMath math="\boldsymbol{y}' = A(x)\boldsymbol{y} + \boldsymbol{b}(x)" /> の解で、<InlineMath math="\boldsymbol{y}_p(x_0) = \boldsymbol{0}" /> をみたす。非斉次系の一般解は <InlineMath math="\boldsymbol{y} = \Phi(x)\boldsymbol{c} + \boldsymbol{y}_p(x)" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.1-2 より <InlineMath math="\det\Phi(t) \neq 0" /> であり、逆行列の成分は余因子を <InlineMath math="\det\Phi" /> で割ったものなので連続である。よって <InlineMath math="\displaystyle \boldsymbol{v}(x) = \int_{x_0}^x \Phi(t)^{-1}\boldsymbol{b}(t)\,dt" /> は微分可能で <InlineMath math="\boldsymbol{v}' = \Phi^{-1}\boldsymbol{b}" /> である。<InlineMath math="\boldsymbol{y}_p = \Phi\boldsymbol{v}" /> を積の微分法で微分すると</p>
                <BlockMath math="\boldsymbol{y}_p' = \Phi'\boldsymbol{v} + \Phi\boldsymbol{v}' = A\Phi\boldsymbol{v} + \Phi\Phi^{-1}\boldsymbol{b} = A\boldsymbol{y}_p + \boldsymbol{b}" />
                <p className="mt-2">となる。<InlineMath math="\boldsymbol{v}(x_0) = \boldsymbol{0}" /> より <InlineMath math="\boldsymbol{y}_p(x_0) = \boldsymbol{0}" /> である。任意の解 <InlineMath math="\boldsymbol{y}" /> について <InlineMath math="\boldsymbol{y} - \boldsymbol{y}_p" /> は斉次系の解なので、Theorem 6.1-2 より <InlineMath math="\Phi\boldsymbol{c}" /> と書ける。逆にこの形の関数は解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                行列の計算に慣れるため、簡単な例で公式を使ってみましょう。
            </p>

            <ContentBox type="example" title="Example 6.1-4 (定数変化法の計算)">
                <p><InlineMath math="\boldsymbol{y}' = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}\boldsymbol{y} + \begin{pmatrix} 0 \\ 1 \end{pmatrix}" /> を考える。斉次系 <InlineMath math="y_1' = y_2" />、<InlineMath math="y_2' = 0" /> の解として <InlineMath math="(1, 0)^\top" /> と <InlineMath math="(x, 1)^\top" /> がとれ、</p>
                <BlockMath math="\Phi(x) = \begin{pmatrix} 1 & x \\ 0 & 1 \end{pmatrix}, \quad \Phi(t)^{-1} = \begin{pmatrix} 1 & -t \\ 0 & 1 \end{pmatrix}" />
                <p className="mt-2">である。<InlineMath math="\Phi(t)^{-1}\boldsymbol{b} = (-t, 1)^\top" /> を <InlineMath math="0" /> から <InlineMath math="x" /> まで積分すると <InlineMath math="(-x^2/2, x)^\top" /> であり</p>
                <BlockMath math="\boldsymbol{y}_p = \begin{pmatrix} 1 & x \\ 0 & 1 \end{pmatrix}\begin{pmatrix} -x^2/2 \\ x \end{pmatrix} = \begin{pmatrix} x^2/2 \\ x \end{pmatrix}" />
                <p className="mt-2">となる。検算すると <InlineMath math="(x^2/2)' = x = y_2" />、<InlineMath math="x' = 1" /> であり、方程式をみたす。これは <InlineMath math="y'' = 1" /> を連立系に書き換えたもので、特殊解 <InlineMath math="x^2/2" /> を与えている。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「行列形式への変換」を学びました。大切な点を次に整理します。続く §6.2 では「対角化可能な場合の解法」に進みます。
            </p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>連立線形方程式は <InlineMath math="\boldsymbol{y}' = A(x)\boldsymbol{y} + \boldsymbol{b}(x)" /> と書け、<InlineMath math="n" /> 階方程式は同伴行列を使って連立系に書き換えられる（Proposition 6.1-1）。</li>
                    <li>斉次連立系の解空間は <InlineMath math="n" /> 次元であり、<InlineMath math="\boldsymbol{y} \mapsto \boldsymbol{y}(x_0)" /> は線形同型である（Theorem 6.1-1）。</li>
                    <li>基本解行列 <InlineMath math="\Phi" /> についてリウヴィルの公式 <InlineMath math="\displaystyle \det\Phi(x) = \det\Phi(x_0)\exp\int_{x_0}^x\operatorname{tr}A" /> が成り立ち、一般解は <InlineMath math="\Phi(x)\boldsymbol{c}" /> である（Theorem 6.1-2）。</li>
                    <li>非斉次系の特殊解は <InlineMath math="\displaystyle \Phi(x)\int_{x_0}^x\Phi(t)^{-1}\boldsymbol{b}(t)\,dt" /> である（Theorem 6.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
