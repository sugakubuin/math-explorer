import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CartanHadamard() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節では、正の曲率が空間を小さくまとめることを見ました。逆に、断面曲率が非正ならば、測地線は互いに近づかず、共役点もありません（Proposition 4.4-3）。このとき、指数写像は、接空間からもとの多様体への被覆写像になります。本節では、この結果であるカルタン＝アダマールの定理を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非正曲率と指数写像</h2>
            <p className="leading-relaxed">まず、断面曲率が非正で完備な多様体を、名前をつけて扱います。</p>

            <ContentBox type="definition" title="Definition 5.3-1 (ハダマール多様体)">
                <p>完備で単連結な、断面曲率が非正（<InlineMath math="K \le 0" />）のリーマン多様体を<b>ハダマール多様体（Hadamard manifold）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (ハダマール多様体の例)">
                <p><InlineMath math="\mathbb{R}^n" />（<InlineMath math="K = 0" />）と、双曲空間 <InlineMath math="\mathbb{H}^n" />（<InlineMath math="K = -1" />）は、ハダマール多様体である。<InlineMath math="\mathbb{H}^n" /> の完備性は、次のように示される。上半空間 <InlineMath math="\{(x,y) : y > 0\}" /> で、<InlineMath math="p = (x_0,y_0)" /> から長さ <InlineMath math="r" /> 以内の曲線は、<InlineMath math="\int|dy|/y \le r" /> より、<InlineMath math="y \in [y_0e^{-r},y_0e^r]" /> にとどまり、さらに <InlineMath math="|\Delta x| \le \int|dx| \le y_0e^r\,r" /> である。したがって、距離についての閉球は、<InlineMath math="\mathbb{H}^n" /> のコンパクトな部分集合に含まれ、有界な閉集合はコンパクトで、Theorem 3.4-1 より完備である。球面は <InlineMath math="K > 0" /> なので、ハダマール多様体ではない。</p>
            </ContentBox>
            <p className="leading-relaxed">非正曲率では、完備性から、指数写像が接空間全体で定義され、さらに局所微分同相になります。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (非正曲率での指数写像)">
                <p><InlineMath math="(M,g)" /> が完備で連結、<InlineMath math="K \le 0" /> ならば、任意の <InlineMath math="p \in M" /> で、<InlineMath math="\exp_p : T_pM \to M" /> は、<InlineMath math="T_pM" /> 全体で定義された局所微分同相写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>完備性より <InlineMath math="\exp_p" /> は <InlineMath math="T_pM" /> 全体で定義される（Theorem 3.4-1）。Proposition 4.4-3 より、共役点はないので、Proposition 4.4-2 より、<InlineMath math="d(\exp_p)_v" /> は、すべての <InlineMath math="v" /> で正則である。逆関数定理より、局所微分同相である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">局所等長写像と被覆写像</h2>
            <p className="leading-relaxed">完備なリーマン多様体からの局所等長写像は、被覆写像になります。これを2段階で示します。まず、局所等長写像による引き戻し計量の完備性を調べます。</p>

            <ContentBox type="lemma" title="Lemma 5.3-1 (局所微分同相による引き戻しの完備性)">
                <p><InlineMath math="p \in M" /> で、<InlineMath math="\exp_p : T_pM \to M" /> が <InlineMath math="T_pM" /> 全体で定義された局所微分同相であるとする。<InlineMath math="T_pM" /> に、引き戻し計量 <InlineMath math="h = \exp_p^*g" /> を入れると、<InlineMath math="(T_pM,h)" /> は完備である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\exp_p : (T_pM,h) \to (M,g)" /> は局所等長写像なので、測地線を測地線に写す。原点を通る直線 <InlineMath math="c(t) = tv" /> に対し、<InlineMath math="\exp_p\circ c = \gamma_v" /> は <InlineMath math="M" /> の測地線である。局所等長写像による測地線の逆像は、測地線なので（局所的に逆写像をとる）、<InlineMath math="c" /> は <InlineMath math="h" /> の測地線である。<InlineMath math="c" /> は <InlineMath math="\mathbb{R}" /> 全体で定義されるので、原点での <InlineMath math="h" /> の指数写像は <InlineMath math="T_pM" /> 全体で定義される。Theorem 3.4-1 の (c) より、<InlineMath math="(T_pM,h)" /> は完備である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">完備な多様体からの局所等長写像が、被覆写像になることを示します。</p>

            <ContentBox type="lemma" title="Lemma 5.3-2 (完備多様体からの局所等長写像は被覆写像)">
                <p><InlineMath math="(N,h)" /> を完備で連結なリーマン多様体、<InlineMath math="(M,g)" /> を連結なリーマン多様体とし、<InlineMath math="f : N \to M" /> を局所等長写像とする。このとき <InlineMath math="f" /> は全射で、被覆写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>局所等長写像は測地線を測地線に写すので（Proposition 3.1-3）、<InlineMath math="f\circ\exp_n = \exp_{f(n)}\circ df_n" /> が成り立つ。左辺が <InlineMath math="T_nN" /> 全体で定義されるので、<InlineMath math="\exp_{f(n)}" /> は <InlineMath math="T_{f(n)}M" /> 全体で定義され、Theorem 3.4-1 より、<InlineMath math="M" /> は完備である。また、任意の <InlineMath math="q \in M" /> は、<InlineMath math="q = \exp_{f(n)}(w) = f(\exp_n(df_n^{-1}w))" /> と書けるので、<InlineMath math="f" /> は全射である。</p>
                <p><InlineMath math="q \in M" /> と、<InlineMath math="\exp_q" /> が <InlineMath math="B_\varepsilon(0)" /> で微分同相となる <InlineMath math="\varepsilon" /> をとり、<InlineMath math="B = \exp_q(B_\varepsilon(0))" /> とする。<InlineMath math="f(n) = q" /> となる <InlineMath math="n" /> に対し、<InlineMath math="f\circ\exp_n|_{B_\varepsilon(0)} = \exp_q\circ df_n|_{B_\varepsilon(0)}" /> は微分同相なので、<InlineMath math="\exp_n" /> は <InlineMath math="B_\varepsilon(0)" /> で単射かつ局所微分同相で、<InlineMath math="U_n = \exp_n(B_\varepsilon(0))" /> から <InlineMath math="B" /> への <InlineMath math="f" /> の制限は、微分同相である。</p>
                <p><InlineMath math="U_n" /> が互いに交わらないことを示す。<InlineMath math="x \in U_n\cap U_{n'}" /> とすると、<InlineMath math="x = \exp_n(a) = \exp_{n'}(a')" /> で、<InlineMath math="f(x)" /> を考えると <InlineMath math="df_na = df_{n'}a'" /> である。<InlineMath math="n,n'" /> から <InlineMath math="x" /> に向かう2本の測地線は、<InlineMath math="f" /> で同じ測地線に写り、<InlineMath math="x" /> での速度は、<InlineMath math="df_x" /> が単射なので一致する。したがって、2本の測地線は、<InlineMath math="x" /> から逆向きにたどる同じ測地線で、<InlineMath math="n = n'" /> である。</p>
                <p>最後に <InlineMath math="f^{-1}(B) = \bigcup U_n" /> である。実際、<InlineMath math="f(x) = y \in B" /> とし、<InlineMath math="y" /> から <InlineMath math="q" /> への動径方向の測地線を <InlineMath math="x" /> から持ち上げる（<InlineMath math="N" /> の完備性より、延長できる）。終点 <InlineMath math="n" /> は <InlineMath math="f(n) = q" /> で、<InlineMath math="x \in U_n" /> である。よって <InlineMath math="B" /> は、<InlineMath math="f" /> によって一様に被覆される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">カルタン＝アダマールの定理と応用</h2>
            <p className="leading-relaxed">2つの補題を組み合わせます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (カルタン＝アダマールの定理)">
                <p><InlineMath math="(M,g)" /> を、完備で連結な、断面曲率が非正のリーマン多様体とする。このとき、任意の <InlineMath math="p \in M" /> で、<InlineMath math="\exp_p : T_pM \to M" /> は被覆写像である。特に、<InlineMath math="M" /> の普遍被覆は <InlineMath math="\mathbb{R}^n" /> と微分同相で、<InlineMath math="M" /> が単連結ならば、<InlineMath math="\exp_p" /> は微分同相で、<InlineMath math="M \cong \mathbb{R}^n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 5.3-1 と Lemma 5.3-1 より、引き戻し計量 <InlineMath math="h" /> で <InlineMath math="(T_pM,h)" /> は完備で、<InlineMath math="\exp_p : (T_pM,h) \to (M,g)" /> は局所等長写像である。Lemma 5.3-2 より、<InlineMath math="\exp_p" /> は被覆写像である。<InlineMath math="T_pM" /> は単連結なので、これは普遍被覆である。<InlineMath math="M" /> が単連結なら、被覆写像は1枚で、微分同相である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、指数写像が被覆写像になる例を見ます。</p>

            <ContentBox type="example" title="Example 5.3-2 (指数写像が被覆写像になる例)">
                <p>平坦トーラス <InlineMath math="T^n = \mathbb{R}^n/\mathbb{Z}^n" /> は、完備で <InlineMath math="K = 0" /> である。<InlineMath math="\exp_p" /> は、商写像 <InlineMath math="\mathbb{R}^n \to T^n" /> と同一視され、被覆写像である。<InlineMath math="\mathbb{H}^n" /> では、<InlineMath math="\exp_p" /> は <InlineMath math="T_p\mathbb{H}^n \cong \mathbb{R}^n" /> から <InlineMath math="\mathbb{H}^n" /> への微分同相である。一方、<InlineMath math="K > 0" /> の <InlineMath math="S^2" /> では、<InlineMath math="\exp_p" /> は被覆写像でない（半径 <InlineMath math="\pi" /> の円周を、対蹠点1点につぶす）。</p>
            </ContentBox>
            <p className="leading-relaxed">この定理は、閉多様体の位相に、強い制約を与えます。</p>

            <ContentBox type="corollary" title="Corollary 5.3-1 (非正曲率の閉多様体)">
                <p><InlineMath math="M" /> がコンパクトで連結な <InlineMath math="n" /> 次元（<InlineMath math="n \ge 1" />）多様体で、断面曲率が非正の計量をもつならば、<InlineMath math="\pi_1(M)" /> は無限群である。特に、単連結なコンパクト多様体（<InlineMath math="n \ge 1" />）は、<InlineMath math="K \le 0" /> の計量をもたない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>コンパクトなら完備である（Corollary 3.4-1）。Theorem 5.3-1 より、普遍被覆は <InlineMath math="\mathbb{R}^n" /> で、コンパクトでない。被覆のファイバーの元の個数は <InlineMath math="|\pi_1(M)|" /> で、これが有限ならば、被覆空間 <InlineMath math="\mathbb{R}^n" /> は、コンパクトな <InlineMath math="M" /> の有限被覆なのでコンパクトになり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定理の位置づけについて、補足します。</p>

            <ContentBox type="remark" title="カルタン＝アダマールの定理の意味">
                <p>球面 <InlineMath math="S^n" />（<InlineMath math="n \ge 2" />）は、コンパクトで単連結なので、<InlineMath math="K \le 0" /> の計量をもちません。また、種数が <InlineMath math="2" /> 以上の閉曲面は、<InlineMath math="K = -1" /> の計量をもちます（一意化定理）が、その普遍被覆は双曲平面です。一般に、<InlineMath math="K \le 0" /> の閉多様体は、普遍被覆が <InlineMath math="\mathbb{R}^n" /> なので、位相的には、基本群だけで決まる（アスフェリカル）多様体です。また、この定理は、<InlineMath math="K \le 0" /> のとき共役点がなく、指数写像が局所微分同相になること（Proposition 4.4-3）に基づいています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="K \le 0" /> で完備ならば、指数写像は全域で定義された局所微分同相である（Proposition 5.3-1）。</li>
                    <li>完備多様体からの局所等長写像は、被覆写像である（Lemma 5.3-1、Lemma 5.3-2）。</li>
                    <li>カルタン＝アダマールの定理：<InlineMath math="K \le 0" /> の完備多様体では、指数写像は被覆写像で、単連結ならば <InlineMath math="\mathbb{R}^n" /> と微分同相である（Theorem 5.3-1）。</li>
                    <li><InlineMath math="K \le 0" /> のコンパクト多様体は、基本群が無限である（Corollary 5.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
