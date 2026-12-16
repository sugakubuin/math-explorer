import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MatrixGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §1.2 で一般線形群 <InlineMath math="GL_n(\mathbb{R})" /> を導入し、以後の章でくり返し例として使ってきました。本節では、行列の群をまとめて調べます。特殊線形群、内積を保つ直交群と特殊直交群、そして有限体上の行列群を扱い、二面体群が直交群の中に実現されることや、有限体上の一般線形群の位数の公式を示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">一般線形群と特殊線形群</h2>

            <p>
                これまでに示した結果を、行列群の言葉でまとめておきます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.5-1 (一般線形群と特殊線形群)">
                <p><InlineMath math="SL_n(\mathbb{R}) \trianglelefteq GL_n(\mathbb{R})" /> であり、</p>
                <BlockMath math="GL_n(\mathbb{R})/SL_n(\mathbb{R}) \cong \mathbb{R}^{\times}" />
                <p className="mt-2">が成り立つ。また <InlineMath math="Z(SL_2(\mathbb{R})) = \{\pm I\}" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\det : GL_n(\mathbb{R}) \to \mathbb{R}^{\times}" /> は全射準同型で、核は <InlineMath math="SL_n(\mathbb{R})" /> である（Example 5.1-4）。Theorem 5.2-1 と第一同型定理（Theorem 6.1-1）から前半が従う。</p>
                <p className="mt-2"><InlineMath math="\pm I" /> はすべての行列と可換で行列式は <InlineMath math="1" /> なので、中心に属する。逆に <InlineMath math="A \in Z(SL_2(\mathbb{R}))" /> とする。Example 2.1-5 の行列 <InlineMath math="U" />、<InlineMath math="L" /> は行列式 <InlineMath math="1" /> なので <InlineMath math="SL_2(\mathbb{R})" /> に属し、<InlineMath math="A" /> はこれらと可換である。Example 2.1-5 と同じ計算から <InlineMath math="A = aI" /> であり、<InlineMath math="\det A = a^2 = 1" /> より <InlineMath math="a = \pm 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="SL_2(\mathbb{R})" /> の中には、加法群と同型な部分群があります。
            </p>

            <ContentBox type="example" title="Example 7.5-1 (上三角単位行列の群)">
                <p><InlineMath math="t \in \mathbb{R}" /> について</p>
                <BlockMath math="u(t) = \begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}" />
                <p className="mt-2">とおくと、<InlineMath math="\det u(t) = 1" /> であり、</p>
                <BlockMath math="u(s)\,u(t) = \begin{pmatrix} 1 & s + t \\ 0 & 1 \end{pmatrix} = u(s + t)" />
                <p className="mt-2">である。よって <InlineMath math="t \mapsto u(t)" /> は <InlineMath math="(\mathbb{R}, +)" /> から <InlineMath math="SL_2(\mathbb{R})" /> への準同型であり、<InlineMath math="u(t) = I" /> は <InlineMath math="t = 0" /> のときに限るので単射である。像 <InlineMath math="U = \{u(t) \mid t \in \mathbb{R}\}" /> は <InlineMath math="SL_2(\mathbb{R})" /> の部分群で（Proposition 5.1-3）、<InlineMath math="U \cong (\mathbb{R}, +)" /> である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">直交群と特殊直交群</h2>

            <p>
                ユークリッド空間の長さと角度を保つ変換は、直交行列で表されます。行列 <InlineMath math="A" /> の転置を <InlineMath math="{}^t\!A" /> と書きます。
            </p>

            <ContentBox type="definition" title="Definition 7.5-1 (直交群と特殊直交群)">
                <p><InlineMath math="n" /> 次実正方行列で <InlineMath math="{}^t\!AA = I" /> をみたすもの全体</p>
                <BlockMath math="O_n(\mathbb{R}) = \{A \mid {}^t\!AA = I\}" />
                <p className="mt-2">を<b>直交群（orthogonal group）</b>という。記号 <InlineMath math="O_n(\mathbb{R})" /> のほか <InlineMath math="O(n)" /> も使われる。そのうち行列式が <InlineMath math="1" /> のもの全体</p>
                <BlockMath math="SO_n(\mathbb{R}) = \{A \in O_n(\mathbb{R}) \mid \det A = 1\}" />
                <p className="mt-2">を<b>特殊直交群（special orthogonal group）</b>という。記号 <InlineMath math="SO_n(\mathbb{R})" /> のほか <InlineMath math="SO(n)" /> も使われる。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 7.5-2 (回転と鏡映)">
                <p>(1) 回転行列</p>
                <BlockMath math="R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}" />
                <p className="mt-2">について、<InlineMath math="{}^t\!R(\theta)R(\theta)" /> の対角成分は <InlineMath math="\cos^2\theta + \sin^2\theta = 1" />、非対角成分は <InlineMath math="0" /> であり、<InlineMath math="\det R(\theta) = 1" /> なので <InlineMath math="R(\theta) \in SO_2(\mathbb{R})" /> である。</p>
                <p className="mt-2">(2) 鏡映 <InlineMath math="S = \mathrm{diag}(1, -1)" /> は <InlineMath math="{}^t\!SS = I" />、<InlineMath math="\det S = -1" /> をみたし、<InlineMath math="S \in O_2(\mathbb{R})" /> だが <InlineMath math="S \notin SO_2(\mathbb{R})" /> である。</p>
                <p className="mt-2">(3) 加法定理より</p>
                <BlockMath math="R(\alpha)R(\beta) = \begin{pmatrix} \cos\alpha\cos\beta - \sin\alpha\sin\beta & -(\sin\alpha\cos\beta + \cos\alpha\sin\beta) \\ \sin\alpha\cos\beta + \cos\alpha\sin\beta & \cos\alpha\cos\beta - \sin\alpha\sin\beta \end{pmatrix} = R(\alpha + \beta)" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p>
                直交群が実際に群であること、そして内積を保つ行列全体であることを示します。<InlineMath math="\mathbb{R}^n" /> の列ベクトル <InlineMath math="x, y" /> の内積を <InlineMath math="x \cdot y = {}^t x\, y" /> と書きます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.5-2 (直交群の性質)">
                <p>(1) <InlineMath math="O_n(\mathbb{R})" /> は <InlineMath math="GL_n(\mathbb{R})" /> の部分群である。</p>
                <p className="mt-2">(2) <InlineMath math="A \in O_n(\mathbb{R})" /> であるための必要十分条件は、すべての <InlineMath math="x, y \in \mathbb{R}^n" /> について <InlineMath math="(Ax) \cdot (Ay) = x \cdot y" /> となることである。</p>
                <p className="mt-2">(3) <InlineMath math="SO_n(\mathbb{R})" /> は <InlineMath math="O_n(\mathbb{R})" /> の指数 <InlineMath math="2" /> の正規部分群である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="{}^t\!AA = I" /> なら <InlineMath math="(\det A)^2 = 1" /> なので <InlineMath math="A" /> は正則で、<InlineMath math="A^{-1} = {}^t\!A" /> である。このとき <InlineMath math="A\,{}^t\!A = I" /> も成り立つ。<InlineMath math="I \in O_n(\mathbb{R})" /> であり、<InlineMath math="A, B \in O_n(\mathbb{R})" /> なら</p>
                <BlockMath math="\begin{aligned} {}^t(AB^{-1})(AB^{-1}) &= {}^t(A\,{}^t\!B)(A\,{}^t\!B) \\ &= B\,{}^t\!AA\,{}^t\!B = B\,{}^t\!B = I \end{aligned}" />
                <p className="mt-2">なので <InlineMath math="AB^{-1} \in O_n(\mathbb{R})" /> である。Proposition 2.1-3 より部分群である。</p>
                <p className="mt-2">(2) <InlineMath math="(Ax) \cdot (Ay) = {}^t x\,{}^t\!AA\,y" /> なので、<InlineMath math="{}^t\!AA = I" /> なら内積は保たれる。逆に内積が保たれるなら、標準基底 <InlineMath math="e_i, e_j" /> を代入して <InlineMath math="{}^t\!AA" /> の <InlineMath math="(i, j)" /> 成分は <InlineMath math="e_i \cdot e_j" />、すなわち <InlineMath math="i = j" /> なら <InlineMath math="1" />、そうでなければ <InlineMath math="0" /> であり、<InlineMath math="{}^t\!AA = I" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\det" /> を <InlineMath math="O_n(\mathbb{R})" /> に制限すると、(1) より <InlineMath math="\{\pm 1\}" /> への準同型である。<InlineMath math="\mathrm{diag}(-1, 1, \ldots, 1) \in O_n(\mathbb{R})" /> の行列式は <InlineMath math="-1" /> なので全射であり、核は <InlineMath math="SO_n(\mathbb{R})" /> である。Theorem 5.2-1 と第一同型定理より <InlineMath math="SO_n(\mathbb{R}) \trianglelefteq O_n(\mathbb{R})" />、<InlineMath math="O_n(\mathbb{R})/SO_n(\mathbb{R}) \cong \{\pm 1\}" /> であり、指数は <InlineMath math="2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="n = 2" /> のときは、直交群の元を具体的に書き下せます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.5-3 (2 次の直交群)">
                <p><InlineMath math="SO_2(\mathbb{R}) = \{R(\theta) \mid \theta \in \mathbb{R}\}" /> であり、これは <InlineMath math="\mathbb{R}/2\pi\mathbb{Z}" /> と同型なアーベル群である。<InlineMath math="O_2(\mathbb{R})" /> の <InlineMath math="SO_2(\mathbb{R})" /> に属さない元は <InlineMath math="R(\theta)S" />（<InlineMath math="S = \mathrm{diag}(1, -1)" />）の形をしており、<InlineMath math="O_2(\mathbb{R})" /> は非可換である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A \in O_2(\mathbb{R})" /> とすると、<InlineMath math="{}^t\!AA = I" /> は <InlineMath math="A" /> の 2 本の列が長さ <InlineMath math="1" /> で互いに直交することを意味する。第 1 列を <InlineMath math="(\cos\theta, \sin\theta)" /> と書くと、第 2 列はそれに直交する長さ <InlineMath math="1" /> のベクトルなので <InlineMath math="\pm(-\sin\theta, \cos\theta)" /> である。符号が <InlineMath math="+" /> なら <InlineMath math="A = R(\theta)" /> で <InlineMath math="\det A = 1" />、<InlineMath math="-" /> なら</p>
                <BlockMath math="A = \begin{pmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{pmatrix} = R(\theta)S" />
                <p className="mt-2">で <InlineMath math="\det A = -1" /> である。よって <InlineMath math="SO_2(\mathbb{R}) = \{R(\theta)\}" /> である。</p>
                <p className="mt-2">Example 7.5-2 (3) より <InlineMath math="\theta \mapsto R(\theta)" /> は <InlineMath math="(\mathbb{R}, +)" /> から <InlineMath math="SO_2(\mathbb{R})" /> への全射準同型で、<InlineMath math="R(\theta) = I" /> は <InlineMath math="\cos\theta = 1" />、<InlineMath math="\sin\theta = 0" />、すなわち <InlineMath math="\theta \in 2\pi\mathbb{Z}" /> と同値である。第一同型定理より <InlineMath math="\mathbb{R}/2\pi\mathbb{Z} \cong SO_2(\mathbb{R})" /> であり、<InlineMath math="\mathbb{R}/2\pi\mathbb{Z}" /> はアーベル群なので <InlineMath math="SO_2(\mathbb{R})" /> もアーベル群である。</p>
                <p className="mt-2">最後に、直接計算すると <InlineMath math="SR(\theta)S = R(-\theta)" /> なので <InlineMath math="SR(\theta) = R(-\theta)S" /> である。<InlineMath math="\theta = \pi/2" /> とすると <InlineMath math="R(-\pi/2) \neq R(\pi/2)" /> なので <InlineMath math="SR(\pi/2) \neq R(\pi/2)S" /> であり、<InlineMath math="O_2(\mathbb{R})" /> は非可換である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この構造から、§7.3 の二面体群が平面の直交変換として実現されます。
            </p>

            <ContentBox type="example" title={<span>Example 7.5-3 (<InlineMath math="O_2(\mathbb{R})" /> の中の <InlineMath math="D_n" />)</span>}>
                <p><InlineMath math="n \geq 3" /> とし、<InlineMath math="r = R(2\pi/n)" />、<InlineMath math="s = S = \mathrm{diag}(1, -1)" /> とおく。<InlineMath math="r^n = R(2\pi) = I" />、<InlineMath math="s^2 = I" /> であり、Proposition 7.5-3 の証明の計算より</p>
                <BlockMath math="srs^{-1} = SR(2\pi/n)S = R(-2\pi/n) = r^{-1}" />
                <p className="mt-2">である。点 <InlineMath math="v_k = (\cos(2\pi k/n), \sin(2\pi k/n))" />（<InlineMath math="k \in \mathbb{Z}/n\mathbb{Z}" />）を頂点とする正 <InlineMath math="n" /> 角形を考えると、<InlineMath math="rv_k = v_{k+1}" />、<InlineMath math="sv_k = v_{-k}" /> である。頂点の番号への作用は Definition 7.3-1 の <InlineMath math="r" />、<InlineMath math="s" /> と一致するので、<InlineMath math="r" />、<InlineMath math="s" /> が生成する <InlineMath math="O_2(\mathbb{R})" /> の部分群は <InlineMath math="D_n" /> と同型である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有限体上の行列群</h2>

            <p>
                行列の成分は、実数でなくてもかまいません。素数 <InlineMath math="p" /> について、<InlineMath math="\mathbb{Z}/p\mathbb{Z}" /> では <InlineMath math="\overline{0}" /> でないすべての元が乗法の逆元をもつので（整数論）、実数と同じように行列式や逆行列が計算できます。
            </p>

            <ContentBox type="definition" title="Definition 7.5-2 (有限体上の行列群)">
                <p><InlineMath math="p" /> を素数とする。<InlineMath math="\mathbb{Z}/p\mathbb{Z}" /> を加法と乗法をそなえた数の体系とみなしたものを<b>有限体（finite field）</b><InlineMath math="\mathbb{F}_p" /> という。<InlineMath math="\mathbb{F}_p" /> を成分とする <InlineMath math="n" /> 次正方行列のうち、行列式が <InlineMath math="0" /> でないもの全体を <InlineMath math="GL_n(\mathbb{F}_p)" />、行列式が <InlineMath math="1" /> のもの全体を <InlineMath math="SL_n(\mathbb{F}_p)" /> と書く。これらは行列の積について群をなし、それぞれ <InlineMath math="\mathbb{F}_p" /> 上の<b>一般線形群</b>、<b>特殊線形群</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 7.5-4 (<InlineMath math="GL_2(\mathbb{F}_2)" /> の元)</span>}>
                <p><InlineMath math="\mathbb{F}_2 = \{0, 1\}" /> を成分とする <InlineMath math="2 \times 2" /> 行列は <InlineMath math="2^4 = 16" /> 個ある。このうち行列式 <InlineMath math="ad - bc" /> が <InlineMath math="2" /> を法として <InlineMath math="1" /> になるものは、次の 6 個である。</p>
                <BlockMath math="\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \ \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \ \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}, \ \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}, \ \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}, \ \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}" />
                <p className="mt-2">よって <InlineMath math="|GL_2(\mathbb{F}_2)| = 6" /> である。<InlineMath math="\mathbb{F}_2^{\times} = \{1\}" /> なので、<InlineMath math="SL_2(\mathbb{F}_2) = GL_2(\mathbb{F}_2)" /> である。</p>

            </ContentBox>

            <p>
                一般の <InlineMath math="n" /> と <InlineMath math="p" /> について、位数は次の公式で与えられます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.5-1 (有限体上の一般線形群の位数)">
                <BlockMath math="\begin{aligned} &|GL_n(\mathbb{F}_p)| \\ &\quad = (p^n - 1)(p^n - p)(p^n - p^2) \cdots (p^n - p^{n-1}) \end{aligned}" />
                <p className="mt-2">であり、</p>
                <BlockMath math="|SL_n(\mathbb{F}_p)| = \frac{|GL_n(\mathbb{F}_p)|}{p - 1}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>行列が正則であることは、列ベクトルが線形独立であることと同値である（線形代数の結果は <InlineMath math="\mathbb{F}_p" /> 上でも同じ証明で成り立つ）。そこで、線形独立な列を順に選ぶ方法を数える。<InlineMath math="\mathbb{F}_p^n" /> のベクトルは <InlineMath math="p^n" /> 個ある。第 1 列は <InlineMath math="0" /> でないベクトルで <InlineMath math="p^n - 1" /> 通りである。線形独立な <InlineMath math="i" /> 本の列 <InlineMath math="a_1, \ldots, a_i" /> を選んだとき、それらの線形結合 <InlineMath math="c_1a_1 + \cdots + c_ia_i" />（<InlineMath math="c_j \in \mathbb{F}_p" />）は線形独立性から相異なり、ちょうど <InlineMath math="p^i" /> 個ある。第 <InlineMath math="i + 1" /> 列はこれら以外から選ぶので <InlineMath math="p^n - p^i" /> 通りである。これらを掛け合わせて前半の公式を得る。</p>
                <p className="mt-2"><InlineMath math="\det : GL_n(\mathbb{F}_p) \to \mathbb{F}_p^{\times}" /> は準同型であり、<InlineMath math="t \neq 0" /> について <InlineMath math="\det \mathrm{diag}(t, 1, \ldots, 1) = t" /> なので全射である。核は <InlineMath math="SL_n(\mathbb{F}_p)" /> であり、<InlineMath math="|\mathbb{F}_p^{\times}| = p - 1" /> なので、Corollary 6.1-1 より <InlineMath math="|GL_n(\mathbb{F}_p)| = |SL_n(\mathbb{F}_p)|\,(p - 1)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                公式を小さな場合に当てはめてみます。
            </p>

            <ContentBox type="example" title={<span>Example 7.5-5 (位数の計算と <InlineMath math="GL_2(\mathbb{F}_2) \cong S_3" />)</span>}>
                <p>(1) <InlineMath math="p = 3" />、<InlineMath math="n = 2" /> では</p>
                <BlockMath math="\begin{aligned} |GL_2(\mathbb{F}_3)| &= (9 - 1)(9 - 3) = 48, \\ |SL_2(\mathbb{F}_3)| &= \frac{48}{2} = 24 \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="p = 2" />、<InlineMath math="n = 2" /> では <InlineMath math="(4 - 1)(4 - 2) = 6" /> で、Example 7.5-4 と一致する。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{F}_2^2" /> の <InlineMath math="0" /> でないベクトルは <InlineMath math="v_1 = (1, 0)" />、<InlineMath math="v_2 = (0, 1)" />、<InlineMath math="v_3 = (1, 1)" />（列ベクトル）の 3 個である。<InlineMath math="A \in GL_2(\mathbb{F}_2)" /> は <InlineMath math="\mathbb{F}_2^2" /> の全単射で <InlineMath math="0" /> を <InlineMath math="0" /> に写すので、<InlineMath math="\{v_1, v_2, v_3\}" /> を並べ替える。<InlineMath math="A" /> にこの並べ替えを対応させる写像 <InlineMath math="GL_2(\mathbb{F}_2) \to S_3" /> は、行列の積が写像の合成に対応するので準同型である。<InlineMath math="A" /> は <InlineMath math="Av_1" />、<InlineMath math="Av_2" />（<InlineMath math="A" /> の列）で決まるので単射であり、両辺の位数がともに <InlineMath math="6" /> なので全単射である。よって <InlineMath math="GL_2(\mathbb{F}_2) \cong S_3" /> である。</p>

            </ContentBox>

            <p>
                行列群は、さらに進んだ数学への入口でもあります。
            </p>

            <ContentBox type="remark" title="連続群と有限単純群への入口">
                <p><InlineMath math="O_n(\mathbb{R})" />、<InlineMath math="SO_n(\mathbb{R})" />、<InlineMath math="SL_n(\mathbb{R})" /> は、群であると同時に滑らかな図形（多様体）でもあるリー群の代表例であり、リー群とリー代数で扱います。一方、有限体上の行列群からは有限単純群の重要な系列が得られます。たとえば <InlineMath math="SL_2(\mathbb{F}_p)" /> をその中心 <InlineMath math="\{\pm I\}" /> で割った群は <InlineMath math="p \geq 5" /> で単純群になることが知られており、<InlineMath math="p = 5" /> のときは位数 <InlineMath math="60" /> で <InlineMath math="A_5" /> と同型です。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「行列群」について見てきました。最後に、要点をまとめておきます。
            </p>

            <ContentBox type="note" title="§7.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="GL_n(\mathbb{R})/SL_n(\mathbb{R}) \cong \mathbb{R}^{\times}" />、<InlineMath math="Z(SL_2(\mathbb{R})) = \{\pm I\}" /> である。</li>
                    <li>直交群 <InlineMath math="O_n(\mathbb{R})" /> は内積を保つ行列全体のなす群で、特殊直交群 <InlineMath math="SO_n(\mathbb{R})" /> はその指数 <InlineMath math="2" /> の正規部分群である。<InlineMath math="SO_2(\mathbb{R}) \cong \mathbb{R}/2\pi\mathbb{Z}" /> は回転の群である。</li>
                    <li><InlineMath math="R(2\pi/n)" /> と <InlineMath math="\mathrm{diag}(1, -1)" /> は <InlineMath math="O_2(\mathbb{R})" /> の中で <InlineMath math="D_n" /> を生成する。</li>
                    <li><InlineMath math="|GL_n(\mathbb{F}_p)| = (p^n - 1)(p^n - p) \cdots (p^n - p^{n-1})" />、<InlineMath math="|SL_n(\mathbb{F}_p)| = |GL_n(\mathbb{F}_p)|/(p - 1)" /> であり、<InlineMath math="GL_2(\mathbb{F}_2) \cong S_3" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
