import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PoincareHopfTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">閉多様体上のベクトル場が、孤立した零点をもつとき、各零点の指数の総和は、ベクトル場のとり方によらず、多様体のオイラー標数に等しくなります。これがポアンカレ＝ホップの定理です。本節では、前節の指数と、第4章のオイラー数、第3章のモース理論を組み合わせて、この定理を証明し、零点をもたないベクトル場の存在条件を導きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ポアンカレ＝ホップの定理</h2>

            <p className="leading-relaxed">孤立した零点が、非退化でない場合には、ベクトル場を零点の近くで摂動して、非退化にします。このとき、近くの零点の指数の総和は変わりません。</p>

            <ContentBox type="lemma" title="Lemma 5.4-1 (零点の非退化化)">
                <p><InlineMath math="v" /> を、<InlineMath math="M" /> 上の滑らかなベクトル場で、孤立した零点 <InlineMath math="p_1, \dots, p_m" /> をもつものとする。このとき、<InlineMath math="p_i" /> の小さな近傍の外では <InlineMath math="v" /> に一致し、すべての零点が非退化であるベクトル場 <InlineMath math="\tilde{v}" /> が存在して、各 <InlineMath math="p_i" /> の近傍内の零点の指数の総和は、<InlineMath math="\mathrm{ind}_{p_i}(v)" /> に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p_i" /> の座標球体 <InlineMath math="B_i" />（互いに素で、<InlineMath math="v" /> は <InlineMath math="\bar{B}_i" /> 上で <InlineMath math="p_i" /> 以外に零点をもたない）をとる。Lemma 4.4-1 の方法で、<InlineMath math="B_i" /> 内で <InlineMath math="v" /> に小さな定数ベクトル <InlineMath math="a" /> を加える。<InlineMath math="w_a(x) = v(x) + \beta(x) a" /> とする（<InlineMath math="\beta" /> は、<InlineMath math="B_i" /> の内側で <InlineMath math="1" />、外側で <InlineMath math="0" /> となる切断関数）。写像 <InlineMath math="(x, a) \mapsto v(x) + \beta(x) a" /> は、<InlineMath math="\beta = 1" /> の領域で <InlineMath math="a" /> について沈めなので、Theorem 1.4-1 により、ほとんどすべての小さな <InlineMath math="a" /> で、<InlineMath math="w_a \pitchfork 0" />、すなわち零点は非退化である。<InlineMath math="a" /> が小さければ、境界 <InlineMath math="\partial B_i" /> 上の <InlineMath math="w_a / |w_a|" /> は、<InlineMath math="v / |v|" /> にホモトピックなので、写像度は変わらない。Theorem 5.3-1 より、<InlineMath math="B_i" /> 内の <InlineMath math="w_a" /> の零点の指数の総和は、<InlineMath math="\mathrm{ind}_{p_i}(v)" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">摂動の様子を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 5.4-1 (退化した零点の摂動)">
                <p><InlineMath math="\mathbb{C}" /> 上の <InlineMath math="v(z) = z^2" /> は、原点が退化した零点（微分が <InlineMath math="0" />）で、指数は <InlineMath math="2" /> である。<InlineMath math="a = -1" /> を加えた <InlineMath math="w(z) = z^2 - 1" /> は、<InlineMath math="z = \pm 1" /> を零点にもち、どちらも非退化で、指数 <InlineMath math="+1" /> である（Example 5.3-4）。総和は <InlineMath math="2" /> で、確かに変わらない。</p>
            </ContentBox>

            <p className="leading-relaxed">以上を使って、ポアンカレ＝ホップの定理を示します。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (ポアンカレ＝ホップの定理)">
                <p><InlineMath math="M" /> を、向き付けられた連結な閉多様体、<InlineMath math="v" /> を、有限個の零点だけをもつ（すべての零点が孤立した）<InlineMath math="M" /> 上の滑らかなベクトル場とする。このとき、次が成り立つ。</p>
                <BlockMath math="\sum_{p : v(p) = 0} \mathrm{ind}_p(v) = \chi(M)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 5.4-1 により、<InlineMath math="v" /> を、すべての零点が非退化であるベクトル場 <InlineMath math="\tilde{v}" /> に取り替えても、指数の総和は変わらない。<InlineMath math="\tilde{v}" /> は、<InlineMath math="TM" /> の切断として、零切断に横断的である。非退化な零点 <InlineMath math="p" /> の指数は、<InlineMath math="\mathrm{sgn} \det d\tilde{v}_p" />（Proposition 5.3-2）で、これは、Definition 4.4-2 の符号 <InlineMath math="\varepsilon(p)" /> に一致する。したがって、指数の総和は、<InlineMath math="TM" /> のオイラー数 <InlineMath math="e(TM)" /> である。Theorem 4.4-1 により、これは切断のとり方によらず、Theorem 4.4-2 により、<InlineMath math="\chi(M)" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">いくつかの曲面で、この定理を確かめます。</p>

            <ContentBox type="example" title="Example 5.4-2 (球面とトーラスのベクトル場)">
                <p>(1) <InlineMath math="S^2" /> の回転場（Example 5.3-3）の指数の総和は <InlineMath math="1 + 1 = 2 = \chi(S^2)" /> である。</p>
                <p>(2) <InlineMath math="T^2 = S^1 \times S^1" /> では、<InlineMath math="v = (\partial_\theta, 0)" /> が、零点をもたず、指数の総和は <InlineMath math="0 = \chi(T^2)" /> である。</p>
                <p>(3) 種数 <InlineMath math="g" /> の曲面 <InlineMath math="\Sigma_g" /> では、<InlineMath math="\chi = 2 - 2g" /> なので、任意のベクトル場の指数の総和は <InlineMath math="2 - 2g" /> である。<InlineMath math="g \ge 2" /> では、少なくとも <InlineMath math="2g - 2" /> 個の、負の指数をもつ零点が存在する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">零点をもたないベクトル場</h2>

            <p className="leading-relaxed">ポアンカレ＝ホップの定理から、零点をもたないベクトル場が存在するための条件が得られます。必要条件は、ただちに従います。</p>

            <ContentBox type="corollary" title="Corollary 5.4-1 (零点をもたないベクトル場の必要条件)">
                <p>向き付けられた連結な閉多様体 <InlineMath math="M" /> が、零点をもたない滑らかなベクトル場をもつならば、<InlineMath math="\chi(M) = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>零点をもたないベクトル場の指数の総和は <InlineMath math="0" />（零点の集合が空）なので、Theorem 5.4-1 より <InlineMath math="\chi(M) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">偶数次元の球面で、この系を使います。</p>

            <ContentBox type="example" title="Example 5.4-3 (偶数次元球面)">
                <p><InlineMath math="n" /> が偶数のとき、<InlineMath math="\chi(S^n) = 1 + (-1)^n = 2 \ne 0" /> なので、<InlineMath math="S^n" /> は、零点をもたないベクトル場をもたない（毛玉の定理の別証明。4-9 代数的トポロジー の Theorem 4.3-1 を参照）。<InlineMath math="n" /> が奇数のとき、<InlineMath math="\chi(S^n) = 0" /> で、実際に、Example 5.2-3 の回転場が存在する。</p>
            </ContentBox>

            <p className="leading-relaxed">逆も成り立ちます。証明には、ホップの次数定理（Theorem 5.2-2）を使います。</p>

            <ContentBox type="theorem" title="Theorem 5.4-2 (ホップの定理)">
                <p><InlineMath math="M" /> を、<InlineMath math="n \ge 2" /> 次元の、向き付けられた連結な閉多様体とする。<InlineMath math="M" /> が、零点をもたない滑らかなベクトル場をもつことと、<InlineMath math="\chi(M) = 0" /> は、同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>必要性は、Corollary 5.4-1 による。十分性を示す。<InlineMath math="\chi(M) = 0" /> とし、非退化な零点だけをもつベクトル場 <InlineMath math="v" /> をとる（Lemma 4.4-1）。零点を <InlineMath math="p_1, \dots, p_m" /> とする。Lemma 5.1-1 の流れを使って、各 <InlineMath math="p_i" /> を、1つの座標球体 <InlineMath math="B" /> の中に集めるように、<InlineMath math="v" /> を、微分同相の族で引き戻して取り替える。<InlineMath math="v" /> は、<InlineMath math="B" /> の外には零点をもたず、<InlineMath math="B" /> 内の指数の総和は、Theorem 5.4-1 により <InlineMath math="\chi(M) = 0" /> である。したがって、Theorem 5.3-1 より、<InlineMath math="\deg(v / |v|\, |_{\partial B}) = 0" /> である。</p>
                <p><InlineMath math="v / |v| : \partial B \to S^{n-1}" /> は、写像度 <InlineMath math="0" /> なので、Theorem 5.2-2 により、定値写像に滑らかにホモトピックである。したがって、<InlineMath math="B" /> 内で、境界の値を保ったまま、零点をもたないベクトル場に取り替えられる（ホモトピーを、<InlineMath math="B" /> の動径方向にそって使う）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">曲面で、この定理を確かめます。</p>

            <ContentBox type="example" title="Example 5.4-4 (オイラー標数が0の曲面)">
                <p>トーラス <InlineMath math="T^2" /> は、<InlineMath math="\chi = 0" /> で、零点をもたないベクトル場をもつ（Example 5.4-2）。一方、種数 <InlineMath math="g \ge 2" /> の曲面は、<InlineMath math="\chi = 2 - 2g \ne 0" /> なので、零点をもたないベクトル場をもたない。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、定理の一般化を述べます。</p>

            <ContentBox type="remark" title="ポアンカレ＝ホップの定理の一般化">
                <p>本節では、向き付けられた多様体について示しました。向き付けられない閉多様体の場合も、同じ式が成り立ちます。向き付けの二重被覆 <InlineMath math="\tilde{M} \to M" /> にベクトル場を持ち上げると、零点が2倍になり、指数も保たれるので、<InlineMath math="\sum \mathrm{ind} = \chi(\tilde{M}) / 2 = \chi(M)" /> が従います（<InlineMath math="\chi(\tilde{M}) = 2\chi(M)" /> を使う）。また、境界のある多様体では、ベクトル場が境界で外向きなら、同じ式が成り立ち、境界で内向きなら、符号 <InlineMath math="(-1)^n" /> がつきます。Theorem 5.4-2 の証明は概略で、零点を一か所に集める議論の詳細は、ミルナーの『微分トポロジー』を参照してください。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>退化した零点は、近くで摂動して非退化にでき、指数の総和は保たれる。</li>
                    <li>ポアンカレ＝ホップの定理：向き付けられた閉多様体上の孤立零点をもつベクトル場の、指数の総和は <InlineMath math="\chi(M)" /> に等しい。</li>
                    <li>零点をもたないベクトル場が存在することと、<InlineMath math="\chi(M) = 0" /> は同値である（十分性はホップの次数定理による）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
