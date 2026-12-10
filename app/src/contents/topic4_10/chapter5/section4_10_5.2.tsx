import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ApplicationsOfDegree() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">写像度は、一見すると位相的な量ですが、解析学や代数学の古典的な定理を、驚くほど簡単に証明します。本節では、代数学の基本定理、毛玉の定理、ブラウワーの不動点定理を、写像度から導きます。最後に、写像度がホモトピー類を完全に分類するという、ホップの次数定理の主張を述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数学の基本定理</h2>

            <p className="leading-relaxed">複素多項式は、リーマン球面 <InlineMath math="S^2 = \mathbb{C} \cup \{\infty\}" /> の自己写像に拡張されます。この写像の写像度を、2通りに計算します。</p>

            <ContentBox type="lemma" title="Lemma 5.2-1 (多項式の写像度)">
                <p><InlineMath math="p(z) = a_n z^n + \cdots + a_0" />（<InlineMath math="a_n \ne 0" />、<InlineMath math="n \ge 1" />）に対し、<InlineMath math="P : S^2 \to S^2" /> を、<InlineMath math="P|_{\mathbb{C}} = p" />、<InlineMath math="P(\infty) = \infty" /> で定める。<InlineMath math="P" /> は滑らかで、<InlineMath math="\deg P = n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\infty" /> の近傍の座標 <InlineMath math="w = 1/z" /> で、<InlineMath math="P" /> は <InlineMath math="w \mapsto 1/p(1/w) = w^n / (a_n + a_{n-1} w + \cdots + a_0 w^n)" /> となり、<InlineMath math="w = 0" /> の近傍で滑らかである。したがって、<InlineMath math="P" /> は滑らかである。</p>
                <p><InlineMath math="p'" /> の零点（有限個）の像の集合を <InlineMath math="C" /> とすると、<InlineMath math="c \in \mathbb{C} \setminus C" /> は <InlineMath math="P" /> の正則値である（<InlineMath math="p" /> が正則 <InlineMath math="\Rightarrow" /> 微分が複素数の掛け算）。<InlineMath math="p(z) = c" /> は、重複度を除いて <InlineMath math="n" /> 個の相異なる解をもつ（<InlineMath math="c" /> が臨界値でないので、重根をもたない）。各解 <InlineMath math="z_0" /> で、<InlineMath math="dP_{z_0}" /> は、複素数 <InlineMath math="p'(z_0) \ne 0" /> の掛け算で、実行列としての行列式は <InlineMath math="|p'(z_0)|^2 > 0" /> なので、符号は <InlineMath math="+1" /> である。したがって、<InlineMath math="\deg P = n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最も簡単な場合に、この補題を確かめます。</p>

            <ContentBox type="example" title="Example 5.2-1 (2次多項式)">
                <p><InlineMath math="p(z) = z^2" /> は、<InlineMath math="p' = 2z" /> の零点 <InlineMath math="z = 0" /> の像 <InlineMath math="C = \{0\}" /> を除く点 <InlineMath math="c" /> で、<InlineMath math="z = \pm \sqrt{c}" /> の2点を逆像にもつ。どちらも符号は <InlineMath math="+1" /> なので、<InlineMath math="\deg P = 2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">これを使うと、多項式が零点をもつことが示せます。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (代数学の基本定理)">
                <p>定数でない複素係数の多項式 <InlineMath math="p(z)" /> は、少なくとも1つの複素数の零点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p" /> が零点をもたないとする。Lemma 5.2-1 の <InlineMath math="P : S^2 \to S^2" /> は、<InlineMath math="0" /> を像にもたない。すると、<InlineMath math="0" /> は <InlineMath math="P" /> の正則値で（逆像が空集合）、逆像の個数は <InlineMath math="0" /> なので、<InlineMath math="\deg P = 0" /> である。これは、Lemma 5.2-1 の <InlineMath math="\deg P = n \ge 1" /> に矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">毛玉の定理と不動点定理</h2>

            <p className="leading-relaxed">球面から球面への写像で、恒等写像と対蹠写像の写像度が異なることから、偶数次元球面上のベクトル場が、必ず零点をもつことが従います。まず、対蹠写像の写像度を計算します。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (対蹠写像の写像度)">
                <p>対蹠写像 <InlineMath math="a : S^n \to S^n" />、<InlineMath math="a(x) = -x" /> の写像度は、<InlineMath math="(-1)^{n+1}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a" /> は微分同相で、すべての点が正則値であり、各点の逆像は1点である。<InlineMath math="x \in S^n" /> で、<InlineMath math="T_xS^n = x^{\perp}" /> の基底 <InlineMath math="(e_1, \dots, e_n)" /> を、<InlineMath math="(x, e_1, \dots, e_n)" /> が <InlineMath math="\mathbb{R}^{n+1}" /> の向きに合う（外向き法線が先頭）ようにとる。<InlineMath math="da_x(e_i) = -e_i" /> で、<InlineMath math="a(x) = -x" /> の外向き法線は <InlineMath math="-x" /> である。<InlineMath math="T_{-x}S^n" /> の向きは、<InlineMath math="(-x, f_1, \dots, f_n)" /> が <InlineMath math="\mathbb{R}^{n+1}" /> の向きに合う基底 <InlineMath math="(f_i)" /> で定まる。<InlineMath math="(-x, -e_1, \dots, -e_n) = (-1)^{n+1} (x, e_1, \dots, e_n)" /> なので、<InlineMath math="(-e_1, \dots, -e_n)" /> は、<InlineMath math="T_{-x}S^n" /> の向きに対して、符号 <InlineMath math="(-1)^{n+1}" /> をもつ。したがって、<InlineMath math="\deg a = (-1)^{n+1}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">円周で、対蹠写像の写像度を確かめます。</p>

            <ContentBox type="example" title="Example 5.2-2 (S^1 の対蹠写像)">
                <p><InlineMath math="n = 1" /> のとき、対蹠写像は、<InlineMath math="z \mapsto -z" /> で、角度 <InlineMath math="\pi" /> の回転である。回転は、恒等写像に滑らかにホモトピックなので、写像度は <InlineMath math="1 = (-1)^{1+1}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">偶数次元球面では、<InlineMath math="(-1)^{n+1} = -1" /> で、恒等写像の写像度 <InlineMath math="1" /> と異なります。これを使って、毛玉の定理を示します。</p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (毛玉の定理)">
                <p><InlineMath math="n" /> が偶数のとき、<InlineMath math="S^n" /> 上の連続なベクトル場は、必ず零点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>零点をもたない連続なベクトル場 <InlineMath math="v" /> があるとする。<InlineMath math="\mu = \min |v| > 0" /> とおく。Theorem 2.4-1 により、<InlineMath math="\mathbb{R}^{n+1}" /> に値をもつ滑らかな写像 <InlineMath math="g : S^n \to \mathbb{R}^{n+1}" /> で、<InlineMath math="|g - v| < \mu / 2" /> を満たすものをとる。<InlineMath math="\tilde{v}(x) = g(x) - \langle g(x), x \rangle x" /> は、滑らかな接ベクトル場で、<InlineMath math="v(x) \perp x" /> より <InlineMath math="|\tilde{v} - v| = |P(g - v)| < \mu / 2" />（<InlineMath math="P" /> は <InlineMath math="x^{\perp}" /> への直交射影）となる。したがって <InlineMath math="\tilde{v}" /> も零点をもたない。<InlineMath math="\hat{v} = \tilde{v} / |\tilde{v}|" /> とおき、<InlineMath math="H(x, t) = \cos(\pi t)\, x + \sin(\pi t)\, \hat{v}(x)" /> を定める。<InlineMath math="\hat{v}(x) \perp x" /> より <InlineMath math="|H(x, t)| = 1" /> で、<InlineMath math="H" /> は、<InlineMath math="S^n \to S^n" /> の滑らかなホモトピー、<InlineMath math="H(\cdot, 0) = \mathrm{id}" />、<InlineMath math="H(\cdot, 1) = -\mathrm{id} = a" /> である。Theorem 5.1-1 より <InlineMath math="1 = \deg \mathrm{id} = \deg a = (-1)^{n+1} = -1" /> となり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">奇数次元の球面では、状況が異なります。</p>

            <ContentBox type="example" title="Example 5.2-3 (奇数次元球面のベクトル場)">
                <p><InlineMath math="n = 2m - 1" /> が奇数のとき、<InlineMath math="S^{2m-1} \subset \mathbb{C}^m" /> で、<InlineMath math="v(z) = iz" /> は、零点をもたない滑らかなベクトル場である（<InlineMath math="\langle iz, z \rangle_{\mathbb{R}} = 0" /> より接ベクトル）。この場合、<InlineMath math="(-1)^{n+1} = 1" /> で、矛盾は生じない。</p>
            </ContentBox>

            <p className="leading-relaxed">写像度の別の応用として、ブラウワーの不動点定理があります。</p>

            <ContentBox type="theorem" title="Theorem 5.2-3 (ブラウワーの不動点定理)">
                <p>閉円板 <InlineMath math="D^n" /> から自分自身への連続写像は、不動点をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、<InlineMath math="f" /> を滑らかとして示す。不動点をもたないとする。各 <InlineMath math="x" /> について、<InlineMath math="x" /> から <InlineMath math="f(x)" /> を通る半直線が、<InlineMath math="S^{n-1}" /> と交わる、<InlineMath math="f(x)" /> の側の点を <InlineMath math="r(x)" /> とする。<InlineMath math="r(x)" /> は、二次方程式の根の公式から、<InlineMath math="x" /> について滑らかで、<InlineMath math="r|_{S^{n-1}} = \mathrm{id}" /> である。したがって、<InlineMath math="r : D^n \to S^{n-1}" /> は、滑らかな写像で、<InlineMath math="\mathrm{id}_{S^{n-1}}" /> を拡張する。これは、Example 5.1-4 に矛盾する。</p>
                <p>連続な <InlineMath math="f" /> の場合は、<InlineMath math="F(x) = f(x / \max(1, |x|))" /> により <InlineMath math="\mathbb{R}^n" /> 全体の連続写像に拡張し、Theorem 2.4-1 により、滑らかな <InlineMath math="G : \mathbb{R}^n \to \mathbb{R}^n" /> で、<InlineMath math="|G - F| < \varepsilon" /> となるものをとる。<InlineMath math="g = G / (1 + \varepsilon)" /> は、<InlineMath math="D^n" /> から <InlineMath math="D^n" /> への滑らかな写像で、<InlineMath math="|g - f| < 2\varepsilon" /> を満たす。滑らかな場合から、<InlineMath math="g(x_\varepsilon) = x_\varepsilon" /> となる <InlineMath math="x_\varepsilon" /> が存在する。コンパクト性により、<InlineMath math="\varepsilon \to 0" /> の部分列で <InlineMath math="x_\varepsilon \to x_*" /> となり、<InlineMath math="|f(x_\varepsilon) - x_\varepsilon| < 2\varepsilon" /> から、<InlineMath math="f(x_*) = x_*" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2次元の円板で、この定理を確かめます。</p>

            <ContentBox type="example" title="Example 5.2-4 (2次元の例)">
                <p><InlineMath math="D^2" /> の回転 <InlineMath math="f(z) = e^{i\theta} z" /> は、原点を不動点にもつ。<InlineMath math="f(z) = \dfrac{z + 1}{2}" /> は、<InlineMath math="z = 1" /> を不動点にもつ。どちらも、Theorem 5.2-3 の主張を満たしている。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホップの次数定理</h2>

            <p className="leading-relaxed">写像度は、ホモトピー不変量ですが、球面への写像の場合には、ホモトピー類を完全に分類します。これが、ホップの次数定理です。ここでは主張を述べ、証明は、ポントリャーギン＝サームの構成を使って、§6.4 で与えます。</p>

            <ContentBox type="theorem" title="Theorem 5.2-4 (ホップの次数定理)">
                <p><InlineMath math="M" /> を、<InlineMath math="n" /> 次元の、向き付けられた連結な閉多様体とし、<InlineMath math="f, g : M \to S^n" /> を、滑らかな写像とする。このとき、<InlineMath math="f" /> と <InlineMath math="g" /> が滑らかにホモトピックであることと、<InlineMath math="\deg f = \deg g" /> であることは、同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>必要性は、Theorem 5.1-1 (2) による。十分性は、ポントリャーギン＝サームの構成により、<InlineMath math="f" /> のホモトピー類が、<InlineMath math="f^{-1}(y)" />（正則値の逆像）の、枠付き同境類に対応することと、連結な <InlineMath math="M" /> では、同じ符号つきの個数の枠付き点集合が、枠付き同境であることから従う（§6.4 の Theorem 6.4-2 を参照）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次数定理を、トーラスに適用します。</p>

            <ContentBox type="example" title="Example 5.2-5 (トーラスから球面への写像)">
                <p><InlineMath math="T^2 \to S^2" /> の、滑らかなホモトピー類は、写像度 <InlineMath math="d \in \mathbb{Z}" /> で分類される。たとえば、<InlineMath math="T^2 \to T^2 / (S^1 \vee S^1) \cong S^2" /> は、写像度 <InlineMath math="1" /> で（連続写像は、滑らかな写像に近似できる）、定値写像は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、応用の意味を確認します。</p>

            <ContentBox type="remark" title="写像度の応用と次数定理の意味">
                <p>代数学の基本定理の、この証明は、複素関数論の議論（リウヴィルの定理や偏角の原理）を使わず、写像度だけで完結します。毛玉の定理の証明も、<InlineMath math="\mathrm{id}" /> と <InlineMath math="a" /> の写像度の違いという、1点に集約されます。ホップの次数定理は、「球面への写像のホモトピー類は、整数1つで決まる」ことを述べ、<InlineMath math="[M, S^n] \cong \mathbb{Z}" /> という、ホモトピー集合の計算を与えます。ただし、本節のホップの次数定理の証明は、§6.4 へ送りました。また、ブラウワーの不動点定理の連続の場合は、近似の議論を概略で述べています。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>多項式は、リーマン球面の自己写像で、写像度が次数 <InlineMath math="n" /> に等しい。零点がなければ写像度は <InlineMath math="0" /> になり、代数学の基本定理が従う。</li>
                    <li>対蹠写像の写像度は <InlineMath math="(-1)^{n+1}" /> で、偶数次元球面では、恒等写像とホモトピックでない。これから毛玉の定理が従う。</li>
                    <li>円板から球面への恒等写像の拡張が存在しないことから、ブラウワーの不動点定理が従う。ホップの次数定理は、球面への写像のホモトピー類が、写像度で決まることを述べる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
