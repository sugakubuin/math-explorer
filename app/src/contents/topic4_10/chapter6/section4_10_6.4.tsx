import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PontryaginThomTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節で、枠つき部分多様体から球面への写像を作る崩壊写像と、写像から枠つき部分多様体を取り出す正則値の逆像を定義しました。本節では、この2つが、互いに逆であることを示します。すなわち、球面への写像のホモトピー類は、余次元 <InlineMath math="k" /> の枠つき部分多様体の、枠つき同境類と1対1に対応します。この結果は、ホモトピー論の問題を、幾何学の問題に変えます。応用として、ホップの次数定理を証明し、ホモトピー群 <InlineMath math="\pi_n(S^n)" /> を決定します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ポントリャーギン＝サームの定理</h2>

            <p className="leading-relaxed">以下、<InlineMath math="Y" /> は、境界のないコンパクトな多様体とし、<InlineMath math="[Y, S^k]" /> で、滑らかな写像の滑らかなホモトピー類の集合を表します（Corollary 2.4-1 により、連続写像のホモトピー類の集合と一致します）。</p>

            <ContentBox type="theorem" title="Theorem 6.4-1 (ポントリャーギン＝サームの定理)">
                <p>枠つき部分多様体 <InlineMath math="(X, \nu)" /> に、崩壊写像 <InlineMath math="P_{(X, \nu)}" /> のホモトピー類を対応させる写像は、全単射である。</p>
                <BlockMath math="\Phi : \mathrm{Fr}^k(Y) \to [Y, S^k]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><InlineMath math="\Phi" /> が well-defined であることを示す。(a) 崩壊写像の定義には、管状近傍と <InlineMath math="\varepsilon" /> の選択が入る。管状近傍は、アイソトピーを除いて一意で（§2.3 の Remark）、<InlineMath math="\varepsilon" /> を縮める操作は、ホモトピーを与えるので、崩壊写像のホモトピー類は、選択によらない。(b) 枠つき同境 <InlineMath math="(Z, \nu_Z) \subset Y \times [0, 1]" /> に対し、<InlineMath math="Z" /> の管状近傍を、<InlineMath math="t = 0, 1" /> の近傍で積の形にとり、崩壊写像 <InlineMath math="P_Z : Y \times [0, 1] \to S^k" /> を作る。<InlineMath math="P_Z(\cdot, 0) = P_{(X_0, \nu_0)}" />、<InlineMath math="P_Z(\cdot, 1) = P_{(X_1, \nu_1)}" /> なので、<InlineMath math="P_Z" /> は、2つの崩壊写像の間のホモトピーである。</p>
                <p>全射性を示す。滑らかな <InlineMath math="f : Y \to S^k" /> に対し、Sard の定理（Corollary 1.2-1）で、正則値 <InlineMath math="y_0" /> をとり、回転で <InlineMath math="y_0 = 0" /> としてよい。Proposition 6.3-2 により、<InlineMath math="f \simeq P_{(f^{-1}(0), \nu)}" /> である。</p>
                <p>単射性を示す。<InlineMath math="P_{(X_0, \nu_0)} \simeq P_{(X_1, \nu_1)}" /> とする。Theorem 2.4-2 により、滑らかなホモトピー <InlineMath math="F : Y \times [0, 1] \to S^k" /> で、<InlineMath math="t = 0, 1" /> の近傍で <InlineMath math="t" /> によらないものがとれる。<InlineMath math="F" /> は、<InlineMath math="t = 0, 1" /> の近傍で、<InlineMath math="0" /> に横断的である（Proposition 6.3-1 (1)）。Lemma 4.1-1 により、<InlineMath math="F" /> を、その近傍を保って、<InlineMath math="0" /> に横断的にする。<InlineMath math="Z = F^{-1}(0)" /> は、<InlineMath math="Y \times [0, 1]" /> のコンパクトな余次元 <InlineMath math="k" /> の部分多様体で、<InlineMath math="dF" /> が、Definition 6.3-4 のように、枠を与える。<InlineMath math="Z" /> の両端は、Proposition 6.3-1 (2) により、<InlineMath math="(X_0, \nu_0)" /> と <InlineMath math="(X_1, \nu_1)" /> である。したがって、2つは枠つき同境である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最も簡単な場合に、この定理を確かめます。</p>

            <ContentBox type="example" title="Example 6.4-1 (S^1 への写像のホモトピー類)">
                <p><InlineMath math="Y = S^1" />、<InlineMath math="k = 1" /> のとき、<InlineMath math="\mathrm{Fr}^1(S^1)" /> は、符号つきの点の集合の、枠つき同境類で、符号つきの個数 <InlineMath math="d \in \mathbb{Z}" /> で決まる（Theorem 6.4-2）。対応するホモトピー類は、<InlineMath math="z \mapsto z^d" /> で、<InlineMath math="[S^1, S^1] \cong \mathbb{Z}" /> という既知の結果と合う。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホップの次数定理とホモトピー群</h2>

            <p className="leading-relaxed">Theorem 6.4-1 を、<InlineMath math="k = \dim Y" /> の場合に適用すると、<InlineMath math="Y" /> の中の枠つき部分多様体は、符号つきの点の集合になり、写像度が、その符号つきの個数として現れます。</p>

            <ContentBox type="theorem" title="Theorem 6.4-2 (ホップの次数定理)">
                <p><InlineMath math="M" /> を、<InlineMath math="n" /> 次元の、向き付けられた連結な閉多様体とするとき、写像度は、全単射を与える。</p>
                <BlockMath math="\deg : [M, S^n] \to \mathbb{Z}" />
                <p>特に、2つの滑らかな写像 <InlineMath math="f, g : M \to S^n" /> が、滑らかにホモトピックであることと、<InlineMath math="\deg f = \deg g" /> であることは、同値である（Theorem 5.2-4）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\deg" /> が、ホモトピー類について well-defined であることは、Theorem 5.1-1 (2) による。<InlineMath math="k = n" /> の枠つき部分多様体 <InlineMath math="(X, \nu)" /> は、有限個の点 <InlineMath math="x_i" /> と、各点の <InlineMath math="T_{x_i}M" /> の基底 <InlineMath math="\nu(x_i)" /> の組である。<InlineMath math="\nu(x_i)" /> が <InlineMath math="M" /> の向きと同じなら <InlineMath math="\varepsilon_i = +1" />、逆なら <InlineMath math="-1" /> とする。Proposition 6.3-1 (2) により、<InlineMath math="P_{(X, \nu)}" /> は、<InlineMath math="0" /> を正則値とし、<InlineMath math="x_i" /> での符号は <InlineMath math="\varepsilon_i" /> である。したがって、次が成り立つ。</p>
                <BlockMath math="\deg P_{(X, \nu)} = \sum_i \varepsilon_i = \mu(X, \nu)" />
                <p>全射性を示す。<InlineMath math="x_0 \in M" /> と、<InlineMath math="T_{x_0}M" /> の向きに合った基底 <InlineMath math="\nu_0" /> をとる。<InlineMath math="d \ge 0" /> に対し、互いに異なる <InlineMath math="d" /> 点に、同じ型の枠をつけた枠つき部分多様体の崩壊写像は、<InlineMath math="\deg = d" /> をもつ。逆向きの枠をつければ <InlineMath math="\deg = -d" /> をもつ。したがって、<InlineMath math="\deg" /> は全射である。</p>
                <p>単射性を示す。Theorem 6.4-1 により、符号つきの個数が等しい2つの枠つき0次元部分多様体が、枠つき同境であることを示せばよい。(a) 1つの枠つき点は、<InlineMath math="M" /> の中を動かせる。実際、Lemma 5.1-1 の微分同相の族 <InlineMath math="\phi_t" /> による像の軌跡 <InlineMath math="\{(\phi_t(x), t)\} \subset M \times [0, 1]" /> に、<InlineMath math="d\phi_t(\nu)" /> を枠として与えれば、枠つき同境になる。(b) 同じ点での2つの枠が同じ符号（同じ向き）をもてば、<InlineMath math="GL^+(n, \mathbb{R})" /> が連結であること（グラム＝シュミットの直交化で <InlineMath math="SO(n)" /> に変形でき、<InlineMath math="SO(n)" /> は、直交行列の標準形から、単位行列と道で結べる）から、枠の連続的な変形があり、枠つき同境になる。(c) 符号が逆の2点は、<InlineMath math="M" /> の中の短い弧に沿って近づけ、その弧のU字型の折り返し（Example 6.3-2）で、枠つき同境として消せる。(a), (b), (c) により、符号つきの個数 <InlineMath math="d" /> の枠つき0次元部分多様体は、すべて <InlineMath math="d" /> 個の同じ符号の点に同境で、これは <InlineMath math="d" /> だけで決まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面の場合に、この定理を適用します。</p>

            <ContentBox type="example" title="Example 6.4-2 (球面上の写像の分類)">
                <p><InlineMath math="M = S^n" /> の場合、<InlineMath math="[S^n, S^n] \cong \mathbb{Z}" /> で、<InlineMath math="d" /> に対応する類の代表元は、<InlineMath math="d" /> 点の枠つき部分多様体の崩壊写像である。<InlineMath math="n = 1" /> では <InlineMath math="z \mapsto z^d" />（Example 5.1-1）、<InlineMath math="n = 2" /> では、リーマン球面の <InlineMath math="z \mapsto z^d" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">基点つきホモトピー類と自由ホモトピー類の違いは、単連結な空間では、現れません。これを使うと、ホモトピー群が、枠つき同境類として得られます。</p>

            <ContentBox type="corollary" title="Corollary 6.4-1 (ホモトピー群と枠つき同境)">
                <p>(1) <InlineMath math="n \ge 1" /> について、<InlineMath math="\pi_n(S^n) \cong \mathbb{Z}" /> で、同型は写像度で与えられる。</p>
                <p>(2) <InlineMath math="k \ge 2" /> のとき、次の全単射がある。</p>
                <BlockMath math="\pi_{n+k}(S^k) \cong \mathrm{Fr}^k(S^{n+k})" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>球面 <InlineMath math="S^k" />（<InlineMath math="k \ge 2" />）は単連結なので、基点つきホモトピー類の集合 <InlineMath math="\pi_m(S^k)" /> は、自由ホモトピー類の集合 <InlineMath math="[S^m, S^k]" /> と一致する（代数的トポロジーで扱う、基本群の作用についての議論による）。(2) は、Theorem 6.4-1 を <InlineMath math="Y = S^{n+k}" /> に適用して得られる。(1) は、<InlineMath math="n \ge 2" /> では、Theorem 6.4-2 を <InlineMath math="M = S^n" /> に適用して、<InlineMath math="n = 1" /> では、<InlineMath math="\pi_1(S^1) \cong \mathbb{Z}" />（4-9 代数的トポロジー）と、Example 5.1-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最初の非自明なホモトピー群の例を見ます。</p>

            <ContentBox type="example" title={<span>Example 6.4-3 (<InlineMath math="\pi_3(S^2)" />)</span>}>
                <p>(2) で <InlineMath math="k = 2" />、<InlineMath math="n = 1" /> とすると、<InlineMath math="\pi_3(S^2) \cong \mathrm{Fr}^2(S^3)" /> で、<InlineMath math="S^3" /> の中の枠つき円周の同境類に対応する。ポントリャーギンは、これが、枠つき円周と、そのずらしとの絡み数（§4.3）で分類され、<InlineMath math="\mathbb{Z}" /> に同型であることを示した（証明は与えない）。ホップ写像（Example 6.3-5）は、生成元で、その逆像であるホップ・ファイバー2本の絡み数は <InlineMath math="1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、この定理の意味を確認します。</p>

            <ContentBox type="remark" title="ポントリャーギン＝サームの定理の意味">
                <p>ポントリャーギン＝サームの定理は、ホモトピー群を、幾何学的に定義された同境群で計算します。この方向で、<InlineMath math="\pi_{n+k}(S^k)" /> は、<InlineMath math="k" /> が大きいとき（安定域、<InlineMath math="k > n + 1" />）、<InlineMath math="n" /> だけで決まり、安定ホモトピー群 <InlineMath math="\pi_n^s" /> となり、枠つきコボルディズム群に同型です。トムは、この考えを、他の構造（向き付け、スピン構造など）をもつコボルディズム群に一般化し、<InlineMath math="\Omega_n" /> を、トム空間のホモトピー群として計算しました。本節の Theorem 6.4-1 の証明は概略で、管状近傍の一意性と、崩壊写像の構成の整合性の詳細は、ミルナーの『微分トポロジー』を参照してください。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§6.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ポントリャーギン＝サームの定理：<InlineMath math="[Y, S^k]" /> は、余次元 <InlineMath math="k" /> の枠つき部分多様体の枠つき同境類 <InlineMath math="\mathrm{Fr}^k(Y)" /> と、1対1に対応する。</li>
                    <li>ホップの次数定理：<InlineMath math="n" /> 次元の向き付けられた連結な閉多様体から <InlineMath math="S^n" /> への写像は、写像度で分類される。</li>
                    <li>したがって、<InlineMath math="\pi_n(S^n) \cong \mathbb{Z}" /> で、<InlineMath math="\pi_{n+k}(S^k) \cong \mathrm{Fr}^k(S^{n+k})" />（<InlineMath math="k \ge 2" />）である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
