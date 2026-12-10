import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DefinitionOfCohomology() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ホモロジー群は、チェイン複体から作りました。チェイン群の双対（準同型の群）をとると、境界作用素の向きが逆になった、コチェイン複体が得られます。そのホモロジー群が、コホモロジー群です。ホモロジー群と情報の量は同じようですが、コホモロジー群には、写像の引き戻しが自然に定まることや、第6.3節で示すように、積（カップ積）が入って環の構造をもつことなど、ホモロジー群にない利点があります。本節では、コホモロジー群を定義して、0次のコホモロジー群と、ホモロジー群が自由な場合の計算を行います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コチェイン複体とコホモロジー群</h2>

            <p className="leading-relaxed">アーベル群 <InlineMath math="G" />（係数群）を1つ固定します。特異チェイン群 <InlineMath math="C_n(X)" /> から <InlineMath math="G" /> への準同型を、コチェインといいます。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (コチェイン複体)">
                <p>空間 <InlineMath math="X" /> と、アーベル群 <InlineMath math="G" /> に対し、<InlineMath math="C^n(X; G) = \mathrm{Hom}(C_n(X), G)" /> の元を、<b><InlineMath math="G" /> 係数の <InlineMath math="n" /> 次コチェイン（cochain）</b>という。<b>コ境界作用素（coboundary operator）</b>を、次で定める。</p>
                <BlockMath math="\delta : C^n(X; G) \to C^{n+1}(X; G),\qquad (\delta \varphi)(\sigma) = \varphi(\partial \sigma)" />
                <p><InlineMath math="G = \mathbb{Z}" /> のときは、係数を省略して、<InlineMath math="C^n(X)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (コチェインの例)">
                <p>(1) 0次コチェイン <InlineMath math="f \in C^0(X; G)" /> は、<InlineMath math="X" /> の各点に、<InlineMath math="G" /> の元を対応させる関数 <InlineMath math="f : X \to G" /> である（特異0単体は点）。<InlineMath math="(\delta f)(\sigma) = f(\sigma(1)) - f(\sigma(0))" /> は、道 <InlineMath math="\sigma" /> の終点と始点での、<InlineMath math="f" /> の値の差である。</p>
                <p>(2) 2次元単体 <InlineMath math="\tau" /> と、1次コチェイン <InlineMath math="\varphi" /> に対して、<InlineMath math="(\delta \varphi)(\tau) = \varphi(\tau_{12}) - \varphi(\tau_{02}) + \varphi(\tau_{01})" /> である（<InlineMath math="\tau_{ij}" /> は、頂点 <InlineMath math="i, j" /> を結ぶ辺）。</p>
            </ContentBox>

            <p className="leading-relaxed">この <InlineMath math="\delta" /> は、<InlineMath math="\partial" /> の双対なので、2回合成すると0になります。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (コ境界作用素の性質)">
                <p><InlineMath math="\delta \circ \delta = 0" /> である。したがって、<InlineMath math="(C^*(X; G), \delta)" /> はコチェイン複体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(\delta \delta \varphi)(\sigma) = (\delta \varphi)(\partial \sigma) = \varphi(\partial \partial \sigma) = 0" /> である（Theorem 2.2-1 と同様に、特異チェインでも <InlineMath math="\partial \partial = 0" />）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">サイクルとバウンダリーの双対を、コサイクルとコバウンダリーといいます。</p>

            <ContentBox type="definition" title="Definition 6.1-2 (コホモロジー群)">
                <p><InlineMath math="Z^n(X; G) = \ker \delta" /> の元を<b>コサイクル（cocycle）</b>、<InlineMath math="B^n(X; G) = \mathrm{im}\, \delta" /> の元を<b>コバウンダリー（coboundary）</b>という。商群 <InlineMath math="H^n(X; G) = Z^n / B^n" /> を、<b><InlineMath math="G" /> 係数の <InlineMath math="n" /> 次コホモロジー群（cohomology group）</b>という。<InlineMath math="G = \mathbb{Z}" /> のときは、<InlineMath math="H^n(X)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-2 (1点のコホモロジー群)">
                <p>1点 <InlineMath math="\mathrm{pt}" /> では、<InlineMath math="C_n(\mathrm{pt}) = \mathbb{Z}" /> で、境界作用素は、<InlineMath math="n" /> が奇数のとき0、偶数のとき（<InlineMath math="n \ge 2" />）同型である（Example 3.1-3）。したがって、<InlineMath math="C^n(\mathrm{pt}; G) = G" /> で、<InlineMath math="\delta : C^n \to C^{n+1}" /> は、<InlineMath math="n" /> が奇数のとき同型、偶数のとき0である。よって、<InlineMath math="H^0(\mathrm{pt}; G) = G" />、<InlineMath math="H^n(\mathrm{pt}; G) = 0" />（<InlineMath math="n \ge 1" />）である。</p>
            </ContentBox>

            <p className="leading-relaxed">0次のコホモロジー群は、空間の弧状連結成分で決まります。</p>

            <ContentBox type="proposition" title="Proposition 6.1-2 (0次コホモロジー群)">
                <p><InlineMath math="X" /> の弧状連結成分の集合を <InlineMath math="\pi_0(X)" /> とすると、次が成り立つ。</p>
                <BlockMath math="H^0(X; G) \cong G^{\pi_0(X)}" />
                <p>すなわち、<InlineMath math="H^0(X; G)" /> は、弧状連結成分ごとに定数であるような関数 <InlineMath math="X \to G" /> の群である。特に、<InlineMath math="X" /> が弧状連結ならば、<InlineMath math="H^0(X; G) = G" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>1つ前の例より、0次コチェインは関数 <InlineMath math="f : X \to G" /> で、<InlineMath math="\delta f = 0" /> は、すべての道 <InlineMath math="\sigma" /> で <InlineMath math="f(\sigma(1)) = f(\sigma(0))" />、つまり、<InlineMath math="f" /> が弧状連結成分ごとに定数であることと同値である。<InlineMath math="C^{-1} = 0" /> なので、<InlineMath math="B^0 = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホモロジーとの関係</h2>

            <p className="leading-relaxed">コホモロジーのクラスと、ホモロジーのクラスは、値をとることで結びつきます。</p>

            <ContentBox type="definition" title="Definition 6.1-3 (クロネッカー積)">
                <p>コサイクル <InlineMath math="\varphi \in Z^n(X; G)" /> と、サイクル <InlineMath math="z \in Z_n(X)" /> に対し、<InlineMath math="\langle [\varphi], [z] \rangle = \varphi(z) \in G" /> を、<b>クロネッカー積（Kronecker pairing）</b>という。これは、代表元によらず定まり、準同型 <InlineMath math="\kappa : H^n(X; G) \to \mathrm{Hom}(H_n(X), G)" /> を与える。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-3 (クロネッカー積の例)">
                <p>円周の三角形分割（頂点 0, 1, 2）で、サイクル <InlineMath math="z = [0,1] + [1,2] - [0,2]" /> に対し、辺 <InlineMath math="[0,1]" /> で1、他の辺で0をとる1コチェイン <InlineMath math="\varphi" /> は、<InlineMath math="\langle [\varphi], [z] \rangle = 1" /> を与える。</p>
            </ContentBox>

            <p className="leading-relaxed">well-definedness は、サイクルとバウンダリーの性質から従います。<InlineMath math="\varphi" /> が、コサイクルで、<InlineMath math="z" /> がバウンダリーのとき、<InlineMath math="\varphi(\partial c) = (\delta \varphi)(c) = 0" /> です。<InlineMath math="\varphi" /> がコバウンダリー <InlineMath math="\delta \psi" /> で、<InlineMath math="z" /> がサイクルのとき、<InlineMath math="(\delta \psi)(z) = \psi(\partial z) = 0" /> です。クロネッカー積は、一般には、同型を与えません（第7.3節）。ホモロジー群が自由アーベル群の場合は、同型になります。</p>

            <ContentBox type="proposition" title="Proposition 6.1-3 (自由なホモロジーの場合)">
                <p>すべての <InlineMath math="H_n(X)" /> が自由アーベル群ならば、すべての <InlineMath math="n" /> で、次が成り立つ。</p>
                <BlockMath math="\kappa : H^n(X; G) \xrightarrow{\ \cong\ } \mathrm{Hom}(H_n(X), G)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="C_n = C_n(X)" /> は自由アーベル群で、その部分群 <InlineMath math="Z_n, B_n" /> も自由である。<InlineMath math="C_n / Z_n \cong B_{n-1}" /> は自由なので、<InlineMath math="C_n = Z_n \oplus B'_{n-1}" />（<InlineMath math="\partial : B'_{n-1} \to B_{n-1}" /> は同型）と分解できる。<InlineMath math="H_n = Z_n / B_n" /> も自由なので、<InlineMath math="Z_n = B_n \oplus H'_n" /> と分解できる。したがって、チェイン複体は、<InlineMath math="H'_n" />（微分は0）と、<InlineMath math="B'_n \xrightarrow{\cong} B_n" /> の形の複体の直和になる。<InlineMath math="\mathrm{Hom}(-, G)" /> は、直和を保つので、コチェイン複体も同様に分解し、<InlineMath math="H^n(X; G) \cong \mathrm{Hom}(H'_n, G) \cong \mathrm{Hom}(H_n, G)" /> である。この同型は、<InlineMath math="\kappa" /> と一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">代表的な空間の整係数コホモロジー群を求めます。</p>

            <ContentBox type="example" title="Example 6.1-4 (整係数コホモロジー群の計算)">
                <p>(1) 球面 <InlineMath math="S^n" />（<InlineMath math="n \ge 1" />）：<InlineMath math="H^0 = H^n = \mathbb{Z}" /> で、他は0である（Theorem 3.5-3）。</p>
                <p>(2) トーラス：<InlineMath math="H^0 = \mathbb{Z}" />、<InlineMath math="H^1 = \mathbb{Z}^2" />、<InlineMath math="H^2 = \mathbb{Z}" /> である（Example 4.2-1）。種数 <InlineMath math="g" /> の向き付け可能な閉曲面では、<InlineMath math="\mathbb{Z}, \mathbb{Z}^{2g}, \mathbb{Z}" /> である。</p>
                <p>(3) 複素射影空間 <InlineMath math="\mathbb{C}P^n" />：<InlineMath math="H^{2k} = \mathbb{Z}" />（<InlineMath math="0 \le k \le n" />）で、他は0である（Example 5.4-2）。</p>
            </ContentBox>

            <p className="leading-relaxed">捩れがある場合について、注意しておきます。</p>

            <ContentBox type="remark" title="ホモロジーとコホモロジーの違い">
                <p>ホモロジー群に捩れがあるときは、コホモロジー群は <InlineMath math="\mathrm{Hom}(H_n, G)" /> とは、一般に一致しません。例えば、実射影平面では、<InlineMath math="H_1 = \mathbb{Z}/2" /> ですが、<InlineMath math="\mathrm{Hom}(\mathbb{Z}/2, \mathbb{Z}) = 0" /> で、捩れの情報は、<InlineMath math="H^2" /> に現れます（第7.3節のユニバーサル係数定理）。整係数では、コホモロジー群の自由部分は、ホモロジー群の自由部分と同じ階数をもち、捩れは次数が1つ上がります。コホモロジー群の本当の強みは、次の節以降で見る、写像の引き戻しと、カップ積です。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>コチェイン複体 <InlineMath math="C^n(X; G) = \mathrm{Hom}(C_n(X), G)" /> と、コ境界作用素 <InlineMath math="\delta" /> から、コホモロジー群が定まる（Definition 6.1-1、Definition 6.1-2）。</li>
                    <li><InlineMath math="H^0(X; G)" /> は、弧状連結成分ごとに定数な関数の群である（Proposition 6.1-2）。</li>
                    <li>クロネッカー積 <InlineMath math="\kappa" /> は、ホモロジー群が自由のとき同型である（Proposition 6.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
