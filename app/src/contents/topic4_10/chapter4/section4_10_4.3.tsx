import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_3_4 } from '../figures/Figures';

export default function LinkingNumbers() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">空間内の2本の閉じた曲線は、互いに絡み合っているかもしれません。絡み合いの度合いを測る整数が、絡み数です。ガウスは、2つの曲線から、球面への写像を作り、その写像度として絡み数を定義しました。本節では、この定義を、一般の次元に拡張し、絡み数が、交差数と同じ原理（ホモトピー不変性）に従うことを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガウス写像と絡み数</h2>

            <p className="leading-relaxed">以下、<InlineMath math="X, Z \subset \mathbb{R}^n" /> は、互いに交わらない、向き付けられた閉部分多様体（コンパクトで境界なし）で、次元は <InlineMath math="p = \dim X" />、<InlineMath math="q = \dim Z" /> とし、<InlineMath math="p + q = n - 1" /> を満たすとします。このとき、積 <InlineMath math="X \times Z" /> は、<InlineMath math="n - 1" /> 次元で、球面 <InlineMath math="S^{n-1}" /> と、同じ次元です。</p>

            <ContentBox type="definition" title="Definition 4.3-1 (ガウス写像と絡み数)">
                <p>写像 <InlineMath math="\lambda : X \times Z \to S^{n-1}" /> を、次で定め、<b>ガウス写像</b>（Gauss map）という。</p>
                <BlockMath math="\lambda(x, z) = \frac{x - z}{|x - z|}" />
                <p><InlineMath math="X \times Z" /> に積の向きを入れ、<InlineMath math="X, Z" /> が連結のとき、<InlineMath math="\lambda" /> の写像度（4-9 代数的トポロジー の Definition 7.1-3）を、<InlineMath math="X" /> と <InlineMath math="Z" /> の<b>絡み数</b>（linking number）といい、<InlineMath math="L(X, Z)" /> と書く。</p>
                <BlockMath math="L(X, Z) = \deg \lambda" />
                <p>連結でないときは、連結成分の組ごとの絡み数の和とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (絡まない2つの円周)">
                <p><InlineMath math="X = \{(\cos s, \sin s, 1)\}" />、<InlineMath math="Z = \{(\cos t, \sin t, -1)\}" /> は、<InlineMath math="\mathbb{R}^3" /> 内の円周（<InlineMath math="p = q = 1" />、<InlineMath math="n = 3" />）で、<InlineMath math="x - z" /> の第3成分は <InlineMath math="2" /> である。したがって、<InlineMath math="\lambda" /> の像は、開いた上半球面に含まれ、全射でない。全射でない写像の写像度は <InlineMath math="0" /> なので（<InlineMath math="\lambda" /> は、球面から1点を除いた可縮な空間を経由する）、<InlineMath math="L(X, Z) = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">絡み数は、<InlineMath math="X" /> を、<InlineMath math="Z" /> を横切らずに動かしても、変わりません。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (絡み数のホモトピー不変性)">
                <p><InlineMath math="X_t" />（<InlineMath math="0 \le t \le 1" />）を、<InlineMath math="X_0 = X" /> から出発する、<InlineMath math="Z" /> と交わらない、閉部分多様体の連続的な族とする（すなわち、<InlineMath math="h : X \times [0, 1] \to \mathbb{R}^n \setminus Z" /> が連続で、<InlineMath math="h(\cdot, 0)" /> は包含写像、各 <InlineMath math="t" /> で <InlineMath math="h(\cdot, t)" /> は埋め込み）。このとき、<InlineMath math="L(X_t, Z)" /> は <InlineMath math="t" /> によらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ガウス写像 <InlineMath math="\lambda_t(x, z) = \dfrac{h(x, t) - z}{|h(x, t) - z|}" /> は、<InlineMath math="t" /> について連続で、<InlineMath math="\lambda_0" /> から <InlineMath math="\lambda_t" /> へのホモトピーを与える。写像度は、ホモトピー不変（4-9 代数的トポロジー の Definition 7.1-3 の定義から、<InlineMath math="f_*" /> のホモトピー不変性による）なので、<InlineMath math="\deg \lambda_t = \deg \lambda_0" /> である。<InlineMath math="X_t" /> の向きは、<InlineMath math="h(\cdot, t)" /> で <InlineMath math="X" /> の向きを移したものとする。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">不変性を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 4.3-2 (平行移動しても変わらない)">
                <p>Example 4.3-1 の <InlineMath math="X" /> を、<InlineMath math="z" /> 方向に、<InlineMath math="1" /> から <InlineMath math="2" /> まで平行移動しても、<InlineMath math="Z" /> と交わらないので、絡み数は変わらない（<InlineMath math="0" /> のまま）。一方、<InlineMath math="X" /> を <InlineMath math="Z" /> を横切るように動かすと、絡み数が変わる可能性がある（Example 4.3-4 参照）。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、<InlineMath math="X" /> と <InlineMath math="Z" /> を入れ替えたときの符号を調べます。</p>

            <ContentBox type="proposition" title="Proposition 4.3-2 (絡み数の対称性)">
                <p><InlineMath math="X, Z" /> を、上の仮定を満たす部分多様体とする。このとき、次が成り立つ。</p>
                <BlockMath math="L(Z, X) = (-1)^{(p+1)(q+1)}\, L(X, Z)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda_{Z, X} : Z \times X \to S^{n-1}" /> は、次のように分解される。</p>
                <BlockMath math="\lambda_{Z, X} = a \circ \lambda_{X, Z} \circ \sigma" />
                <p>ここで、<InlineMath math="\sigma : Z \times X \to X \times Z" /> は、成分の入れ替え、<InlineMath math="a : S^{n-1} \to S^{n-1}" /> は、対蹠写像である。<InlineMath math="\sigma" /> は微分同相で、積の向きに対する符号は、<InlineMath math="p" /> 次元と <InlineMath math="q" /> 次元の基底ブロックを入れ替えることによる符号 <InlineMath math="(-1)^{pq}" /> である。対蹠写像の写像度は、<InlineMath math="(-1)^{n}" />（4-9 代数的トポロジー の Proposition 4.3-4）である。したがって、<InlineMath math="L(Z, X) = (-1)^{n + pq} L(X, Z)" /> であり、<InlineMath math="n = p + q + 1" /> から <InlineMath math="n + pq \equiv (p + 1)(q + 1) \pmod 2" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">対称性の符号を、いくつかの次元で確かめます。</p>

            <ContentBox type="example" title="Example 4.3-3 (空間曲線の絡み数は対称)">
                <p><InlineMath math="\mathbb{R}^3" /> 内の2本の閉曲線では、<InlineMath math="p = q = 1" /> で、<InlineMath math="(p + 1)(q + 1) = 4" /> は偶数である。したがって、<InlineMath math="L(Z, X) = L(X, Z)" /> である。一方、<InlineMath math="\mathbb{R}^5" /> 内の2つの2次元閉曲面（<InlineMath math="p = q = 2" />）では、<InlineMath math="(p + 1)(q + 1) = 9" /> は奇数で、<InlineMath math="L(Z, X) = -L(X, Z)" /> となる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">交差数との関係</h2>

            <p className="leading-relaxed">絡み数は、<InlineMath math="X" /> が張る多様体 <InlineMath math="W" /> と、<InlineMath math="Z" /> の交差数として、計算できます。これは、絡み数を実際に求める、最も便利な方法です。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (絡み数と交差数)">
                <p><InlineMath math="W" /> を、<InlineMath math="p + 1" /> 次元の、向き付けられたコンパクトな多様体で、<InlineMath math="\partial W = X" /> を満たすものとし、<InlineMath math="F : W \to \mathbb{R}^n" /> を、<InlineMath math="F|_X" /> が包含写像となる滑らかな写像で、<InlineMath math="F \pitchfork Z" /> を満たすものとする。このとき、向きの規約を適切にとれば、次が成り立つ。</p>
                <BlockMath math="L(X, Z) = I(F, Z)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>まず、<InlineMath math="X \times Z" /> 上のガウス写像 <InlineMath math="\lambda" /> を、<InlineMath math="W \times Z" /> 上に <InlineMath math="\Lambda(w, z) = (F(w) - z)/|F(w) - z|" /> として拡張したい。<InlineMath math="F(w) = z" /> となる点 <InlineMath math="(w, z)" /> では定義されないので、この点を取り除く。<InlineMath math="F \pitchfork Z" /> から、<InlineMath math="\{(w, z) : F(w) = z\} \subset W \times Z" /> は、有限個の点 <InlineMath math="(w_i, z_i)" />（各 <InlineMath math="w_i" /> は <InlineMath math="F^{-1}(Z)" /> の点で、符号 <InlineMath math="\varepsilon_i" />）である。</p>
                <p>各点 <InlineMath math="(w_i, z_i)" /> のまわりの小さな球体 <InlineMath math="B_i" /> を取り除いた空間 <InlineMath math="V = (W \times Z) \setminus \bigcup B_i" /> は、境界 <InlineMath math="\partial V = (X \times Z) \sqcup \bigsqcup (-\partial B_i)" /> をもつ、<InlineMath math="n" /> 次元のコンパクトな多様体で、<InlineMath math="\Lambda : V \to S^{n-1}" /> は、<InlineMath math="V" /> 全体で定義される。境界をもつ多様体から定義された写像の、境界の写像度の総和は <InlineMath math="0" /> である（代数的トポロジーで扱う写像度の性質で、境界をもつ多様体の基本類の境界が <InlineMath math="0" /> になることによる）。したがって、<InlineMath math="\displaystyle \deg(\lambda) = \sum_i \deg(\Lambda|_{\partial B_i})" /> となる。<InlineMath math="F \pitchfork Z" /> から、<InlineMath math="\Lambda|_{\partial B_i}" /> は、<InlineMath math="\partial B_i \to S^{n-1}" /> の局所微分同相に近く、写像度は <InlineMath math="\varepsilon_i = \pm 1" /> である。よって、<InlineMath math="\displaystyle L(X, Z) = \sum_i \varepsilon_i = I(F, Z)" /> が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">交差数を使って、ホップ絡み目の絡み数を求めます。</p>

            <ContentBox type="example" title="Example 4.3-4 (ホップ絡み目)">
                <p><InlineMath math="\mathbb{R}^3" /> 内で、<InlineMath math="X = \{x^2 + y^2 = 1,\ z = 0\}" />（<InlineMath math="xy" /> 平面の単位円）と、<InlineMath math="Z = \{(x-1)^2 + z^2 = 1,\ y = 0\}" />（<InlineMath math="xz" /> 平面の、中心 <InlineMath math="(1, 0, 0)" />、半径 <InlineMath math="1" /> の円）を考える。<InlineMath math="X" /> は、単位円板 <InlineMath math="W = \{x^2 + y^2 \le 1,\ z = 0\}" /> の境界である。<InlineMath math="Z" /> と平面 <InlineMath math="z = 0" /> の交点は、<InlineMath math="(0, 0, 0)" /> と <InlineMath math="(2, 0, 0)" /> の2点で、このうち円板 <InlineMath math="W" /> に含まれるのは <InlineMath math="(0, 0, 0)" /> だけである。この点で <InlineMath math="Z" /> の接線は <InlineMath math="z" /> 軸方向で、<InlineMath math="W" /> の接平面と横断的である。したがって、<InlineMath math="I(W, Z) = \pm 1" /> で、Theorem 4.3-1 から <InlineMath math="L(X, Z) = \pm 1" /> である。2つの円は絡んでおり、符号は向きの選び方で決まる。</p>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<>ホップ絡み目。</>}>
                <Fig4_3_4 />
            </Figure>

            <p className="leading-relaxed">逆に、<InlineMath math="X" /> が、<InlineMath math="Z" /> を避ける多様体で張られる場合は、絡み数が <InlineMath math="0" /> になります。</p>

            <ContentBox type="corollary" title="Corollary 4.3-1 (張る多様体が Z と交わらない場合)">
                <p>Theorem 4.3-1 の <InlineMath math="W, F" /> について、<InlineMath math="F(W) \cap Z = \emptyset" /> ならば、<InlineMath math="L(X, Z) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F(W) \cap Z = \emptyset" /> ならば、<InlineMath math="F^{-1}(Z) = \emptyset" /> で、<InlineMath math="F \pitchfork Z" /> は自明に成り立ち、<InlineMath math="I(F, Z) = 0" /> である。Theorem 4.3-1 より、<InlineMath math="L(X, Z) = 0" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">系を、最初の例に適用します。</p>

            <ContentBox type="example" title="Example 4.3-5 (分離された円周の絡み数)">
                <p>Example 4.3-1 の円周 <InlineMath math="X = \{z = 1\}" /> は、円板 <InlineMath math="W = \{x^2 + y^2 \le 1,\ z = 1\}" /> を張り、<InlineMath math="W \cap Z = \emptyset" /> である（<InlineMath math="Z" /> は <InlineMath math="z = -1" /> にある）。したがって、Corollary 4.3-1 から <InlineMath math="L(X, Z) = 0" /> で、Example 4.3-1 の結果に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、絡み数の一般化と限界を述べます。</p>

            <ContentBox type="remark" title="絡み数の一般化と限界">
                <p>絡み数は、次元の組 <InlineMath math="(p, q)" /> によらず、「<InlineMath math="p + q = n - 1" /> の2つの閉部分多様体の絡み合い」を、整数で測ります。<InlineMath math="\mathbb{R}^3" /> 内の曲線の場合は、ガウスの積分公式 <InlineMath math="\dfrac{1}{4\pi} \displaystyle\oint\oint \dfrac{\det(x - z, dx, dz)}{|x - z|^3}" /> で、電磁気学のアンペールの法則とも結びつきます。ただし、絡み数が <InlineMath math="0" /> でも、2つの曲線が分離可能（絡み目として自明）とは限りません。ホワイトヘッド絡み目は、絡み数が <InlineMath math="0" /> ですが、自明ではありません。より精密な不変量（ミルナーの <InlineMath math="\bar\mu" /> 不変量やジョーンズ多項式）が必要になります。なお、Theorem 4.3-1 の証明は概略のみを与えました。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>絡み数は、ガウス写像 <InlineMath math="\lambda(x, z) = (x - z)/|x - z|" /> の写像度である。</li>
                    <li>絡み数は、<InlineMath math="Z" /> を横切らない連続的な変形で不変で、<InlineMath math="L(Z, X) = (-1)^{(p+1)(q+1)} L(X, Z)" /> を満たす。</li>
                    <li><InlineMath math="X = \partial W" /> のとき、絡み数は <InlineMath math="W" /> と <InlineMath math="Z" /> の交差数に等しい。<InlineMath math="W" /> が <InlineMath math="Z" /> を避ければ、絡み数は <InlineMath math="0" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
