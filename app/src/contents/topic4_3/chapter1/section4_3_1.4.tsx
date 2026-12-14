import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_4_2 } from '../figures/Figures';

export default function InversionProblem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">積分 <InlineMath math="\displaystyle \int_0^x dt/\sqrt{1 - t^2}" /> は逆正弦関数ですが、扱いやすいのは逆関数の <InlineMath math="\sin" /> のほうです。アーベルとヤコビは、楕円積分でも逆関数を主役にするとよいことに気づきました。本節では、この発想を実軸上と複素数の範囲の両方で実現します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">逆関数を考える利点は、多価性が周期性に変わることにあります。積分の値が無限通りあるという不便さは、逆関数の側では「同じ値を繰り返す」という扱いやすい性質になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">実軸上の反転</h2>
            <p className="leading-relaxed"><InlineMath math="0 \le k < 1" /> のとき、<InlineMath math="F(\varphi, k)" /> は <InlineMath math="\varphi" /> の単調増加関数で、実数全体を実数全体へ写します。したがって逆関数がとれます。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (振幅と楕円関数 sn)">
                <p><InlineMath math="u = F(\varphi, k)" /> の逆関数を <InlineMath math="\varphi = \mathrm{am}\,u" /> と書き、<b>振幅（amplitude）</b>という。次の3つを<b>ヤコビの楕円関数</b>という。</p>
                <BlockMath math="\begin{aligned} \mathrm{sn}\,u &= \sin(\mathrm{am}\,u) \\ \mathrm{cn}\,u &= \cos(\mathrm{am}\,u) \\ \mathrm{dn}\,u &= \sqrt{1 - k^2\,\mathrm{sn}^2u} \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.4-1 (母数が <InlineMath math="0" /> の場合)</span>}>
                <p><InlineMath math="k = 0" /> では <InlineMath math="u = \varphi" /> なので、<InlineMath math="\mathrm{sn}\,u = \sin u" />、<InlineMath math="\mathrm{cn}\,u = \cos u" />、<InlineMath math="\mathrm{dn}\,u = 1" /> である。ヤコビの楕円関数は、三角関数の変形と考えられる。</p>
            </ContentBox>
            <p className="leading-relaxed">三角関数と同じように、微分は閉じた形になります。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (微分と実周期)">
                <p>次の微分公式が成り立ち、<InlineMath math="\mathrm{sn}" /> は周期 <InlineMath math="4K" /> をもつ。</p>
                <BlockMath math="\begin{aligned} \mathrm{sn}'u &= \mathrm{cn}\,u\;\mathrm{dn}\,u \\ \mathrm{cn}'u &= -\mathrm{sn}\,u\;\mathrm{dn}\,u \\ \mathrm{dn}'u &= -k^2\,\mathrm{sn}\,u\;\mathrm{cn}\,u \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>逆関数の微分より <InlineMath math="d\varphi/du = \sqrt{1 - k^2\sin^2\varphi} = \mathrm{dn}\,u" /> である。連鎖律から3つの公式が従う。<InlineMath math="F(\varphi + \pi, k) = F(\varphi, k) + 2K" /> だから <InlineMath math="\mathrm{am}(u + 2K) = \mathrm{am}\,u + \pi" /> であり、<InlineMath math="\mathrm{sn}(u + 2K) = -\mathrm{sn}\,u" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">実軸の上では、周期は1つしか見えません。もう1つの周期は、変数を複素数にして初めて現れます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">複素数の範囲の反転</h2>
            <p className="leading-relaxed">変数を複素数にすると、積分の値は道の取り方に依存します。道を変えたときの値の差を<b>周期</b>と呼びます。まず、Legendreの曲線の周期を直接計算します。</p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (2つの周期)">
                <p><InlineMath math="0 < k < 1" /> とする。曲線 <InlineMath math="y^2 = (1 - x^2)(1 - k^2x^2)" /> の上の閉曲線に沿う <InlineMath math="dx/y" /> の積分は、<InlineMath math="4K" /> と <InlineMath math="2iK'" /> を値にとる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>区間 <InlineMath math="[-1, 1]" /> を一方の葉で進み、他方の葉で戻る閉曲線では、<InlineMath math="y" /> の符号と向きがともに反転するので、積分は <InlineMath math="\displaystyle 2\int_{-1}^{1}dx/y = 4K" /> である。同様に、区間 <InlineMath math="[1, 1/k]" /> を囲む閉曲線の積分は、この区間で <InlineMath math="y" /> が純虚数になることから <InlineMath math="\pm2i" /> 倍の</p>
                <BlockMath math="\int_1^{1/k}\frac{dx}{\sqrt{(x^2 - 1)(1 - k^2x^2)}} = K'" />
                <p>である。この等式は <InlineMath math="x = (1 - k'^2s^2)^{-1/2}" /> の置換で <InlineMath math="K(k')" /> になることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">周期が2つあるので、逆関数は2方向に周期をもつと期待されます。次の定理は、この期待が一般に正しいことを示します。</p>

            <p className="leading-relaxed">一般化して述べると、面の形と正則な微分形式という抽象的な言葉になりますが、内容は先ほどの計算と同じです。</p>

            <ContentBox type="theorem" title="Theorem 1.4-1 (楕円積分の反転定理)">
                <p><InlineMath math="X" /> を種数 <InlineMath math="1" /> のコンパクトリーマン面、<InlineMath math="\omega" /> を <InlineMath math="0" /> でない正則1形式、<InlineMath math="\displaystyle \Lambda = \{\int_\gamma\omega : \gamma \text{ は閉曲線}\}" /> とする。このとき <InlineMath math="\Lambda" /> は格子で、次の写像は双正則である。</p>
                <BlockMath math="X \to \mathbb{C}/\Lambda, \quad p \mapsto \int_{p_0}^p\omega \bmod \Lambda" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\deg(\omega) = 2g - 2 = 0" /> より <InlineMath math="\omega" /> は零点をもたない。<InlineMath math="X" /> の普遍被覆 <InlineMath math="\tilde{X}" /> 上で <InlineMath math="\displaystyle \Phi(p) = \int_{p_0}^p\omega" /> は一価で、局所双正則である。<InlineMath math="X" /> はコンパクトだから、計量 <InlineMath math="|\omega|" /> に関して <InlineMath math="\tilde{X}" /> は完備である。したがって <InlineMath math="\mathbb{C}" /> の線分は始点を決めれば端まで持ち上がり、<InlineMath math="\Phi" /> は被覆写像となる。<InlineMath math="\mathbb{C}" /> は単連結なので <InlineMath math="\Phi" /> は双正則である。被覆変換は平行移動 <InlineMath math="\displaystyle \Phi(\gamma p) = \Phi(p) + \int_\gamma\omega" /> に対応するから、<InlineMath math="X \cong \mathbb{C}/\Lambda" /> である。商がコンパクトなので <InlineMath math="\Lambda" /> は格子である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理により、曲線の座標 <InlineMath math="x" /> は、<InlineMath math="u = \int\omega" /> の関数として全平面の有理型関数になり、<InlineMath math="\Lambda" /> のすべての元を周期にもちます。これが<b>反転問題</b>の解答です。</p>

            <ContentBox type="example" title="Example 1.4-2 (sn の2つの周期)">
                <p>Theorem 1.4-1 を Proposition 1.4-2 の曲線に適用すると、<InlineMath math="x = \mathrm{sn}\,u" /> は <InlineMath math="\mathbb{C}" /> 全体の有理型関数に延長され、<InlineMath math="4K" /> と <InlineMath math="2iK'" /> を周期にもつ。実軸上の周期 <InlineMath math="4K" /> は Proposition 1.4-1 と一致する。</p>
            </ContentBox>

            <Figure label="Figure 1.4-1" caption={<><InlineMath math="k=0.8" /> の <InlineMath math="\mathrm{sn}\,u" /> の実軸上のグラフと、周期平行四辺形。</>}>
                <Fig1_4_2 />
            </Figure>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="逆にすると簡単になる理由">
                <p>積分 <InlineMath math="u(x)" /> は、道の取り方で値が変わる多価関数です。無限通りの値の差は周期の整数結合ですから、逆関数 <InlineMath math="x(u)" /> の側ではそれが周期性になります。多価性という厄介な性質が、周期性という扱いやすい性質に変わるのです。第2章からは、この周期関数そのものを研究します。</p>
            </ContentBox>
            <p className="leading-relaxed">楕円積分の逆関数は、2つの独立な周期をもつ関数でした。この二重周期性こそが、次章以降の主題になります。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>第一種楕円積分の逆関数として <InlineMath math="\mathrm{sn}, \mathrm{cn}, \mathrm{dn}" /> が定まる（Definition 1.4-1、Proposition 1.4-1）。</li>
                    <li>複素数の範囲では、積分は2つの独立な周期をもつ（Proposition 1.4-2）。</li>
                    <li>種数 <InlineMath math="1" /> の面は、積分によって <InlineMath math="\mathbb{C}/\Lambda" /> と同型になる（Theorem 1.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
