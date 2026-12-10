import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PontryaginThomConstruction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">球面への写像 <InlineMath math="f : Y \to S^k" /> は、正則値の逆像 <InlineMath math="f^{-1}(y)" /> を通して、多様体 <InlineMath math="Y" /> の中の余次元 <InlineMath math="k" /> の部分多様体に対応します。この部分多様体には、<InlineMath math="df" /> から定まる法ベクトルの枠がつきます。逆に、枠つきの部分多様体から、その管状近傍を球面に写して、球面への写像が作れます。この2つの操作が、ポントリャーギン＝サームの構成です。本節では、この構成を定義し、基本的な性質を調べます。ホモトピー類との対応は、§6.4 で示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">枠つき部分多様体</h2>

            <p className="leading-relaxed">以下、<InlineMath math="Y" /> は、境界のないコンパクトな <InlineMath math="m" /> 次元多様体とし、<InlineMath math="k \ge 1" /> とします。</p>

            <ContentBox type="definition" title="Definition 6.3-1 (枠つき部分多様体)">
                <p><InlineMath math="X \subset Y" /> を、余次元 <InlineMath math="k" /> の閉部分多様体とし、<InlineMath math="N X" /> を、その法束とする。<InlineMath math="NX" /> の切断の組 <InlineMath math="\nu = (\nu_1, \dots, \nu_k)" /> で、各点 <InlineMath math="x \in X" /> で <InlineMath math="N_xX" /> の基底になるものを、<InlineMath math="X" /> の<b>枠</b>（framing）といい、組 <InlineMath math="(X, \nu)" /> を<b>枠つき部分多様体</b>（framed submanifold）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (球面の中の点と円周)">
                <p>(1) <InlineMath math="Y = S^n" />、<InlineMath math="k = n" /> のとき、点 <InlineMath math="x" /> の法空間は <InlineMath math="T_xS^n" /> で、枠は、<InlineMath math="T_xS^n" /> の基底 <InlineMath math="(\nu_1, \dots, \nu_n)" /> である。<InlineMath math="S^n" /> の向きと比べて、同じ向きか逆向きかで、符号 <InlineMath math="\pm 1" /> が定まる。</p>
                <p>(2) <InlineMath math="Y = S^3" />、<InlineMath math="k = 2" /> のとき、大円 <InlineMath math="X = \{(\cos t, \sin t, 0, 0)\}" /> の法空間は、<InlineMath math="(x_3, x_4)" /> 方向の2次元空間で、定数の基底 <InlineMath math="\nu_1 = e_3, \nu_2 = e_4" /> が、枠を与える。</p>
            </ContentBox>

            <p className="leading-relaxed">枠つき部分多様体の間の同境を、次のように定めます。</p>

            <ContentBox type="definition" title="Definition 6.3-2 (枠つき同境)">
                <p><InlineMath math="(X_0, \nu_0)" /> と <InlineMath math="(X_1, \nu_1)" /> を、<InlineMath math="Y" /> の余次元 <InlineMath math="k" /> の枠つき部分多様体とする。<InlineMath math="Y \times [0, 1]" /> の余次元 <InlineMath math="k" /> の、コンパクトな枠つき部分多様体 <InlineMath math="(Z, \nu)" /> で、<InlineMath math="t = 0, 1" /> の近傍で <InlineMath math="Z = X_i \times (\text{その近傍})" /> かつ枠が <InlineMath math="\nu_i" /> に一致するものが存在するとき、<InlineMath math="(X_0, \nu_0)" /> と <InlineMath math="(X_1, \nu_1)" /> は<b>枠つき同境</b>であるという。これは同値関係で、同値類の集合を <InlineMath math="\mathrm{Fr}^k(Y)" /> と書く。</p>
            </ContentBox>

            <p className="leading-relaxed">枠つき同境の例を見ておきます。</p>

            <ContentBox type="example" title="Example 6.3-2 (空集合と零同境)">
                <p><InlineMath math="Y = S^n" />、<InlineMath math="k = n" /> で、符号が <InlineMath math="+1" /> と <InlineMath math="-1" /> の2点 <InlineMath math="p, q" /> からなる枠つき部分多様体は、<InlineMath math="p, q" /> を結ぶ弧 <InlineMath math="\gamma \subset S^n \times [0, 1]" /> で、<InlineMath math="t = 1" /> の側が空になるように、U字型に折り曲げたものにより、<InlineMath math="\emptyset" /> と枠つき同境である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ポントリャーギン＝サームの構成</h2>

            <p className="leading-relaxed">枠つき部分多様体から、球面への写像を作ります。管状近傍（Theorem 2.3-1）を、枠によって積の形に書き、その各ファイバーを、球面へ押し出します。</p>

            <ContentBox type="definition" title="Definition 6.3-3 (崩壊写像)">
                <p><InlineMath math="(X, \nu)" /> を、<InlineMath math="Y" /> の枠つき部分多様体とする。Corollary 2.3-2 により、<InlineMath math="X" /> の管状近傍 <InlineMath math="U" /> と、微分同相 <InlineMath math="E : \{(x, v) \in NX : |v| < \varepsilon\} \to U" /> がある。枠により、<InlineMath math="v = \sum t_i \nu_i(x)" /> と書けるので、<InlineMath math="\tau : U \to B^k_\varepsilon" />（<InlineMath math="\tau(E(x, v)) = (t_1, \dots, t_k)" />）が定まる。滑らかな単調増加関数 <InlineMath math="\rho : [0, \varepsilon) \to [0, \infty)" /> を、<InlineMath math="0" /> の近傍で <InlineMath math="\rho(s) = s" />、<InlineMath math="\varepsilon" /> の近傍で <InlineMath math="\rho(s) = e^{1/(\varepsilon - s)}" /> となる微分同相としてとり、<InlineMath math="h(t) = \rho(|t|)\, t / |t|" />（<InlineMath math="h(0) = 0" />）とおく。<InlineMath math="h : B^k_\varepsilon \to \mathbb{R}^k" /> は、<InlineMath math="0" /> の近傍で恒等写像の微分同相で、<InlineMath math="S^k = \mathbb{R}^k \cup \{\infty\}" /> への写像 <InlineMath math="P_{(X, \nu)} : Y \to S^k" /> を、次で定める。</p>
                <BlockMath math="P_{(X, \nu)}(y) = \begin{cases} h\bigl(\tau(y)\bigr) & (y \in U) \\ \infty & (y \notin U) \end{cases}" />
                <p>これを、枠つき部分多様体 <InlineMath math="(X, \nu)" /> の<b>ポントリャーギン＝サーム写像</b>（崩壊写像）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-3 (球面の中の点の崩壊写像)">
                <p><InlineMath math="Y = S^n" />、<InlineMath math="k = n" /> で、点 <InlineMath math="x_0" /> と、<InlineMath math="T_{x_0}S^n" /> の基底 <InlineMath math="\nu" /> を考える。<InlineMath math="x_0" /> のまわりの小さな球体を、<InlineMath math="h" /> により <InlineMath math="\mathbb{R}^n" /> 全体に押し広げ、残りを <InlineMath math="\infty" /> に写すのが、<InlineMath math="P" /> である。この写像は、<InlineMath math="x_0" /> の近傍を、<InlineMath math="S^n \setminus \{\infty\}" /> へ、微分同相に写し、符号 <InlineMath math="\pm 1" />（<InlineMath math="\nu" /> が向きに合うかによる）をもつので、写像度は <InlineMath math="\pm 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この写像が、滑らかで、<InlineMath math="X" /> を、<InlineMath math="0" /> の逆像として復元することを確かめます。</p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (崩壊写像の性質)">
                <p><InlineMath math="P = P_{(X, \nu)}" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="P" /> は滑らかで、<InlineMath math="0 \in \mathbb{R}^k" /> は <InlineMath math="P" /> の正則値である。</p>
                <p>(2) <InlineMath math="P^{-1}(0) = X" /> で、各点 <InlineMath math="x \in X" /> で、<InlineMath math="dP_x" /> は、<InlineMath math="N_xX" /> から <InlineMath math="T_0S^k = \mathbb{R}^k" /> への同型で、<InlineMath math="\nu_i(x)" /> を <InlineMath math="e_i" /> に写す。特に、枠は <InlineMath math="P" /> から復元される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="U" /> の内部では、<InlineMath math="h \circ \tau" /> は滑らかである。<InlineMath math="\infty" /> の近傍の座標 <InlineMath math="w = z / |z|^2" />（<InlineMath math="z \in \mathbb{R}^k" />）では、<InlineMath math="w = h(t) / |h(t)|^2" /> の大きさは <InlineMath math="1/\rho(|t|) = e^{-1/(\varepsilon - |t|)}" /> で、<InlineMath math="|t| \to \varepsilon" /> のとき、すべての階数の微分が <InlineMath math="0" /> に近づく（平坦）。したがって、<InlineMath math="U" /> の外で <InlineMath math="w = 0" /> と定めても、<InlineMath math="P" /> は <InlineMath math="Y" /> 全体で滑らかである。</p>
                <p>(2) <InlineMath math="P(y) = 0" /> となるのは、<InlineMath math="y \in U" /> で <InlineMath math="h(\tau(y)) = 0" />、すなわち <InlineMath math="\tau(y) = 0" /> のときで、これは <InlineMath math="y \in X" /> と同値である。<InlineMath math="X" /> の点 <InlineMath math="x" /> では、<InlineMath math="dh_0 = I" /> と、<InlineMath math="d\tau_x(\nu_i) = e_i" /> から、主張が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">逆向きの操作として、球面への写像から、枠つき部分多様体を作ります。</p>

            <ContentBox type="definition" title="Definition 6.3-4 (正則値の逆像の枠)">
                <p><InlineMath math="f : Y \to S^k" /> を滑らかな写像とし、<InlineMath math="y_0 \in S^k" /> を正則値とする。<InlineMath math="X = f^{-1}(y_0)" /> は、余次元 <InlineMath math="k" /> の閉部分多様体である（Theorem 1.3-1）。<InlineMath math="df_x : T_xY \to T_{y_0}S^k" /> は全射で、核が <InlineMath math="T_xX" /> なので、<InlineMath math="N_xX \to T_{y_0}S^k" /> は同型である。<InlineMath math="T_{y_0}S^k" /> の基底 <InlineMath math="(w_1, \dots, w_k)" /> をとり、この同型による逆像 <InlineMath math="\nu_i(x) \in N_xX" /> を枠とする。組 <InlineMath math="(X, \nu)" /> を、<InlineMath math="f" /> の <InlineMath math="y_0" />（と基底 <InlineMath math="w" />）に関する<b>枠つき逆像</b>という。</p>
            </ContentBox>

            <p className="leading-relaxed">具体的な写像の枠つき逆像を求めます。</p>

            <ContentBox type="example" title="Example 6.3-4 (円周の冪写像)">
                <p><InlineMath math="f : S^1 \to S^1" />、<InlineMath math="f(z) = z^k" /> と、<InlineMath math="y_0 = 1" />、<InlineMath math="T_1S^1" /> の基底 <InlineMath math="w = i" /> について、枠つき逆像は、1の <InlineMath math="|k|" /> 個の <InlineMath math="k" /> 乗根で、各点の枠は <InlineMath math="df_x^{-1}(i)" /> である。<InlineMath math="k > 0" /> のとき、すべて向きと同じ向き（符号 <InlineMath math="+1" />）、<InlineMath math="k < 0" /> のとき、すべて逆向き（符号 <InlineMath math="-1" />）である。</p>
            </ContentBox>

            <p className="leading-relaxed">崩壊写像は、元の写像と、ホモトピーを除いて一致します。</p>

            <ContentBox type="proposition" title="Proposition 6.3-2 (崩壊写像による復元)">
                <p><InlineMath math="f : Y \to S^k" /> を滑らかな写像、<InlineMath math="y_0 = 0 \in \mathbb{R}^k \subset S^k" /> を正則値とし、<InlineMath math="(X, \nu)" /> を、基底 <InlineMath math="(e_1, \dots, e_k)" /> に関する枠つき逆像とする。このとき、<InlineMath math="f" /> は、<InlineMath math="P_{(X, \nu)}" /> に滑らかにホモトピックである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><InlineMath math="X = f^{-1}(0)" /> の管状近傍 <InlineMath math="U" /> と、<InlineMath math="\tau : U \to B^k_\varepsilon" /> を、Definition 6.3-3 のようにとる。<InlineMath math="f \circ E" /> は、<InlineMath math="(x, 0)" /> で <InlineMath math="0" /> をとり、<InlineMath math="v" /> 方向の微分が、<InlineMath math="\nu_i \mapsto e_i" /> となる。したがって、<InlineMath math="\varepsilon" /> を小さくとれば、<InlineMath math="f|_U" /> は、<InlineMath math="\tau" /> に（正則値の近傍で）滑らかなホモトピー <InlineMath math="f_s = (1 - s) f + s \tau" /> でつながる。<InlineMath math="U" /> の外では、<InlineMath math="f" /> は <InlineMath math="0" /> の近傍の値をとらないので、<InlineMath math="S^k" /> から <InlineMath math="0" /> の小さな近傍を除いた可縮な集合に値をとり、<InlineMath math="\infty" /> に連続的に押し込める。これらを、<InlineMath math="U" /> の境界の近傍で貼り合わせ、<InlineMath math="h" /> による再パラメータ化を行うと、<InlineMath math="f \simeq P_{(X, \nu)}" /> を得る。詳細は、ミルナーの『微分トポロジー』を参照されたい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ホップ写像の枠つき逆像を見ます。</p>

            <ContentBox type="example" title="Example 6.3-5 (ホップ写像の逆像)">
                <p>ホップ写像 <InlineMath math="\eta : S^3 \to S^2" />、<InlineMath math="\eta(z_1, z_2) = [z_1 : z_2]" />（<InlineMath math="S^3 \subset \mathbb{C}^2" />、<InlineMath math="S^2 = \mathbb{C}P^1" />）の、正則値 <InlineMath math="[1 : 0]" /> の逆像は、大円 <InlineMath math="X = \{(z_1, 0) : |z_1| = 1\}" /> で、Example 6.3-1 (2) の円周である。枠は、<InlineMath math="d\eta" /> の逆像で定まる。Proposition 6.3-2 より、<InlineMath math="\eta" /> は、この枠つき円周の崩壊写像にホモトピックである。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、この構成の意味を確認します。</p>

            <ContentBox type="remark" title="構成の意味と次節への橋渡し">
                <p>ポントリャーギン＝サームの構成は、「写像のホモトピー類」を、「余次元 <InlineMath math="k" /> の枠つき部分多様体の同境類」という、幾何的な対象に翻訳します。Proposition 6.3-2 は、すべての写像が崩壊写像で表されること（全射性）を保証し、Proposition 6.3-1 は、崩壊写像から枠つき部分多様体が復元されることを保証します。次節では、これらを合わせて、枠つき同境類とホモトピー類が、1対1に対応することを示します。なお、Proposition 6.3-2 の証明は概略のみを与えました。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>枠つき部分多様体は、余次元 <InlineMath math="k" /> の閉部分多様体と、法束の基底の組で、枠つき同境により、集合 <InlineMath math="\mathrm{Fr}^k(Y)" /> をなす。</li>
                    <li>崩壊写像 <InlineMath math="P_{(X, \nu)} : Y \to S^k" /> は、管状近傍を <InlineMath math="\mathbb{R}^k" /> に押し広げ、外を <InlineMath math="\infty" /> に写す。<InlineMath math="0" /> を正則値とし、<InlineMath math="P^{-1}(0) = X" /> で枠を復元する。</li>
                    <li>逆に、滑らかな写像は、正則値の枠つき逆像の崩壊写像にホモトピックである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
