import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DifferentialOfSmoothMaps() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">滑らかな写像は、曲線を曲線に移します。すると速度ベクトルも移るはずです。この対応が、写像の微分です。多変数の微積分のヤコビ行列を、座標によらない形にしたものになります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">写像の微分は、各点で接空間の間の線形写像になります。点ごとに違う線形写像が対応し、その写像が元の写像の局所的な振る舞いを近似します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">微分の定義</h2>

            <ContentBox type="definition" title="Definition 2.3-1 (写像の微分)">
                <p>滑らかな <InlineMath math="F : M \to N" /> と <InlineMath math="p \in M" /> に対し、<InlineMath math="dF_p : T_pM \to T_{F(p)}N" /> を次で定める。</p>
                <BlockMath math="(dF_pv)(g) = v(g \circ F)" />
                <p><InlineMath math="dF_p" /> を <InlineMath math="F" /> の <InlineMath math="p" /> における<b>微分（differential）</b>、または<b>接写像（tangent map）</b>といい、<InlineMath math="F_{*p}" />、<InlineMath math="T_pF" /> とも書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.3-1 (線形写像の微分)">
                <p>線形写像 <InlineMath math="L : \mathbb{R}^m \to \mathbb{R}^n" /> は、曲線 <InlineMath math="p + ta" /> を <InlineMath math="Lp + tLa" /> に移す。<InlineMath math="T_p\mathbb{R}^m" /> を <InlineMath math="\mathbb{R}^m" /> と同一視すれば、<InlineMath math="dL_p = L" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="dF_pv" /> が積の法則を満たすことは、<InlineMath math="v" /> の性質から直接わかります。曲線を使うと、<InlineMath math="dF_p(\gamma'(0)) = (F \circ \gamma)'(0)" /> です。両辺を関数 <InlineMath math="g" /> に作用させると、どちらも <InlineMath math="(g \circ F \circ \gamma)'(0)" /> になるからです。</p>

            <ContentBox type="proposition" title="Proposition 2.3-1 (連鎖律)">
                <p><InlineMath math="dF_p" /> は線形で、次が成り立つ。</p>
                <BlockMath math="d(G \circ F)_p = dG_{F(p)} \circ dF_p" />
                <p>また恒等写像の微分は恒等写像である。とくに微分同相写像の微分は線形同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>線形性は定義から従う。<InlineMath math="(d(G\circ F)v)h = v(h \circ G \circ F) = (dF\,v)(h \circ G)" /> で、これは <InlineMath math="(dG(dF\,v))h" /> に等しい。恒等写像の主張は明らかに定義どおりである。<InlineMath math="F^{-1}" /> があれば、連鎖律より <InlineMath math="dF_p" /> は <InlineMath math="d(F^{-1})_{F(p)}" /> を逆にもつ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">曲線の速度ベクトルを使った表し方は、計算に便利です。行きたい方向をもつ曲線を1本選び、写像で移してから微分すれば、値がわかります。曲線の選び方にはよりません。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">座標表示</h2>
            <p className="leading-relaxed">計算には行列表示を使います。</p>

            <ContentBox type="proposition" title="Proposition 2.3-2 (ヤコビ行列による表示)">
                <p>局所座標 <InlineMath math="x^i" />、<InlineMath math="y^j" /> で <InlineMath math="F" /> の成分を <InlineMath math="F^j = y^j \circ F" /> とすると、次が成り立つ。</p>
                <BlockMath math="dF_p\Bigl(\frac{\partial}{\partial x^i}\Bigr) = \sum_j\frac{\partial F^j}{\partial x^i}(p) \frac{\partial}{\partial y^j}" />
                <p>すなわち <InlineMath math="dF_p" /> の表現行列はヤコビ行列である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.2-1 より、<InlineMath math="y^j" /> の係数は <InlineMath math="dF_p(\partial/\partial x^i)" /> を <InlineMath math="y^j" /> に作用させた値 <InlineMath math="(\partial/\partial x^i)(y^j \circ F)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">連鎖律は、合成写像の微分が微分の合成になるという簡潔な形をしています。微積分の連鎖律では行列の積として書いていたものが、座標に依存しない主張になりました。</p>

            <p className="leading-relaxed">行列の関数で、微分を計算してみます。</p>

            <ContentBox type="example" title="Example 2.3-2 (行列式の微分)">
                <p><InlineMath math="\det : GL(n,\mathbb{R}) \to \mathbb{R}" /> を考える。単位行列 <InlineMath math="I" /> で、曲線 <InlineMath math="I + tH" /> に沿って <InlineMath math="\det(I + tH) = 1 + t\,\mathrm{tr}\,H + (t \text{の2次以上})" /> である。よって <InlineMath math="d(\det)_I(H) = \mathrm{tr}\,H" /> となる。一般の <InlineMath math="A" /> では <InlineMath math="\det(A + tH) = \det A\,\det(I + tA^{-1}H)" /> より、次を得る。</p>
                <BlockMath math="d(\det)_A(H) = \det A \cdot \mathrm{tr}(A^{-1}H)" />
            </ContentBox>
            <p className="leading-relaxed">行列のつくる多様体では、微分を曲線で直接計算できます。単位行列の近くの曲線を考えれば、行列式の微分にトレースが現れます。</p>
            <p className="leading-relaxed">定値写像の特徴づけには、連結性が欠かせません。</p>
            <p className="leading-relaxed">連結でない場合は、成分ごとに別の定数になりえます。</p>

            <p className="leading-relaxed">微分がいつも <InlineMath math="0" /> なら、写像は動きません。</p>

            <ContentBox type="proposition" title="Proposition 2.3-3 (微分が零の写像)">
                <p><InlineMath math="M" /> が連結で、すべての点で <InlineMath math="dF_p = 0" /> ならば、<InlineMath math="F" /> は定値写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連結な座標球の上で、Proposition 2.3-2 より座標表示の偏導関数はすべて <InlineMath math="0" /> なので、<InlineMath math="F" /> は定値である。よって各値の逆像 <InlineMath math="F^{-1}(q)" /> は開集合である。<InlineMath math="N" /> はハウスドルフなので逆像は閉集合でもある。<InlineMath math="M" /> の連結性より、<InlineMath math="F" /> は定値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="関手としての接写像">
                <p>多様体に接空間を、写像に接写像を対応させる操作は、合成と恒等写像を保ちます。このような対応を関手といいます。接空間が線形代数の対象なので、非線形な写像の問題を線形代数に移して調べられます。第3章はその実例です。</p>
            </ContentBox>
            <p className="leading-relaxed">微分の階数や全射性を調べることで、写像の局所的な形がわかります。次章では、逆関数定理を出発点にして、この考えを展開します。</p>

            <ContentBox type="note" title="§2.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>写像の微分は、接ベクトルを接ベクトルに移す線形写像である（Definition 2.3-1）。</li>
                    <li>合成の微分は微分の合成である（Proposition 2.3-1）。</li>
                    <li>局所座標では、微分はヤコビ行列で表される（Proposition 2.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
