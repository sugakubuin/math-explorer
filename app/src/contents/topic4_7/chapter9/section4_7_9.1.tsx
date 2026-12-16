import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function EllipticOperators() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">アティヤ＝シンガーの指数定理は、閉多様体上の楕円型微分作用素の、解の個数の差（指数）を、特性類で表す定理です。本章では、その主張と、代表的な応用を述べます。本節では、そのための準備として、ベクトル束の間の微分作用素と、その主シンボルを定義し、楕円型の条件を述べ、ラプラシアンとドルボー・ド・ラーム型の作用素が、この条件を満たすことを確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">微分作用素と主シンボル</h2>
            <p className="leading-relaxed">以下、<InlineMath math="M" /> は <InlineMath math="n" /> 次元の閉多様体（コンパクトで境界のない多様体）、<InlineMath math="E,F" /> は <InlineMath math="M" /> 上の複素ベクトル束とします。</p>

            <ContentBox type="definition" title="Definition 9.1-1 (微分作用素)">
                <p>線形写像 <InlineMath math="P : \Gamma(E) \to \Gamma(F)" /> が、<InlineMath math="m" /> 階の<b>微分作用素（differential operator）</b>であるとは、局所座標 <InlineMath math="x" /> と、<InlineMath math="E,F" /> の局所標構で、次の形に書けることである。ここで <InlineMath math="a_\alpha(x)" /> は、行列値の滑らかな関数で、<InlineMath math="\alpha" /> は多重指数、<InlineMath math="\partial^\alpha = \partial_{x_1}^{\alpha_1}\cdots\partial_{x_n}^{\alpha_n}" /> である。</p>
                <BlockMath math="Ps = \sum_{|\alpha|\le m}a_\alpha(x)\,\partial^\alpha s" />
            </ContentBox>

            <ContentBox type="example" title="Example 9.1-1 (外微分とラプラシアン)">
                <p>外微分 <InlineMath math="d : \Omega^k(M) \to \Omega^{k+1}(M)" /> は1階の微分作用素である。<InlineMath math="\mathbb{R}^n" /> のラプラシアン <InlineMath math="\displaystyle \Delta = -\sum_j\partial_{x_j}^2" /> は2階である。ベクトル束 <InlineMath math="E" /> の接続 <InlineMath math="\nabla : \Gamma(E) \to \Gamma(T^*M\otimes E)" /> は1階で、座標では <InlineMath math="\displaystyle \sum_j dx_j\otimes(\partial_{x_j} + A_j)" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">最高階の係数だけを取り出したものが、主シンボルです。</p>

            <ContentBox type="definition" title="Definition 9.1-2 (主シンボルと楕円型)">
                <p><InlineMath math="m" /> 階の微分作用素 <InlineMath math="P" /> と、余接ベクトル <InlineMath math="\xi = \sum\xi_jdx_j \in T^*_xM" /> に対し、<b>主シンボル（principal symbol）</b>を、次の線形写像で定める。</p>
                <BlockMath math="\sigma_m(P)(x,\xi) = \sum_{|\alpha|=m}a_\alpha(x)\,(i\xi)^\alpha : E_x \to F_x" />
                <p>すべての <InlineMath math="x \in M" /> と <InlineMath math="\xi \ne 0" /> に対し、<InlineMath math="\sigma_m(P)(x,\xi)" /> が線形同型であるとき、<InlineMath math="P" /> は<b>楕円型（elliptic）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.1-2 (ラプラシアンと外微分)">
                <p><InlineMath math="\mathbb{R}^n" /> のラプラシアンの主シンボルは <InlineMath math="\sigma_2(\Delta)(\xi) = |\xi|^2" /> で、<InlineMath math="\xi \ne 0" /> で <InlineMath math="0" /> でない数なので、楕円型である。外微分 <InlineMath math="d" /> の主シンボルは、<InlineMath math="\sigma_1(d)(\xi)\,\eta = i\,\xi\wedge\eta" /> で、<InlineMath math="\Lambda^k \to \Lambda^{k+1}" /> の線形写像である。<InlineMath math="d" /> は、<InlineMath math="E" /> と <InlineMath math="F" /> の階数が一般に異なるので、同型にならず、楕円型でない。</p>
            </ContentBox>
            <p className="leading-relaxed">主シンボルは、座標によらず定まり、合成と随伴に整合します。作用素 <InlineMath math="P" /> の<b>形式的随伴</b> <InlineMath math="P^*" /> は、<InlineMath math="E,F" /> のエルミート計量と、<InlineMath math="M" /> のリーマン体積で定まる <InlineMath math="L^2" /> 内積に関して、コンパクト台の切断 <InlineMath math="s,t" /> に対し <InlineMath math="\langle Ps,t\rangle = \langle s,P^*t\rangle" /> を満たす作用素です。</p>

            <ContentBox type="proposition" title="Proposition 9.1-1 (主シンボルの性質)">
                <p>(1) <InlineMath math="\sigma_m(P)" /> は、<InlineMath math="T^*M" /> 上で座標によらず定まる、<InlineMath math="\mathrm{Hom}(E,F)" /> の値の関数である。</p>
                <p>(2) <InlineMath math="P,Q" /> が、それぞれ <InlineMath math="m,l" /> 階ならば、<InlineMath math="\sigma_{m+l}(QP)(x,\xi) = \sigma_l(Q)(x,\xi)\,\sigma_m(P)(x,\xi)" /> である。</p>
                <p>(3) <InlineMath math="\sigma_m(P^*)(x,\xi) = \sigma_m(P)(x,\xi)^*" />（エルミート随伴）である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 座標変換 <InlineMath math="y = y(x)" /> で、<InlineMath math="\displaystyle \partial_{x_j} = \sum_k\frac{\partial y_k}{\partial x_j}\partial_{y_k}" /> なので、<InlineMath math="m" /> 階の項の係数は、<InlineMath math="\xi" /> が余接ベクトルとして変換するように変わり、低階の項は <InlineMath math="m" /> 階の項に寄与しない。これは、<InlineMath math="(i\xi)^\alpha" /> の変換と一致する。標構の変換は、<InlineMath math="E_x,F_x" /> の同型による共役である。</p>
                <p>(2) <InlineMath math="QP" /> の <InlineMath math="m+l" /> 階の項は、<InlineMath math="Q" /> の <InlineMath math="l" /> 階の項と、<InlineMath math="P" /> の <InlineMath math="m" /> 階の項の積から得られ、微分が係数にかかる項は、階数が下がる。</p>
                <p>(3) 部分積分で、<InlineMath math="\langle a_\alpha\partial^\alpha s,t\rangle = (-1)^{|\alpha|}\langle s,\partial^\alpha(a_\alpha^*t)\rangle" /> となり、最高階の項は <InlineMath math="(-1)^m a_\alpha^*\partial^\alpha" /> で、これは <InlineMath math="(i\xi)^\alpha" /> の複素共役 <InlineMath math="(-i\xi)^\alpha = (-1)^m(i\xi)^\alpha" /> の符号と一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ラプラシアンとド・ラーム作用素</h2>
            <p className="leading-relaxed">リーマン多様体 <InlineMath math="(M,g)" /> 上の微分形式には、<InlineMath math="L^2" /> 内積があり、外微分 <InlineMath math="d" /> の形式的随伴 <InlineMath math="d^*" /> が定まります。</p>

            <ContentBox type="definition" title="Definition 9.1-3 (ホッジ・ラプラシアンとド・ラーム作用素)">
                <p><InlineMath math="d^*" /> を <InlineMath math="d" /> の形式的随伴とする。<InlineMath math="\displaystyle \Omega^*(M) = \bigoplus_k\Omega^k(M)" /> 上の2階の作用素 <InlineMath math="\Delta = dd^* + d^*d" /> を、<b>ホッジ・ラプラシアン</b>という。<InlineMath math="\Omega^* = \Omega^{\mathrm{ev}}\oplus\Omega^{\mathrm{odd}}" /> への分解に関して、1階の作用素を、次で定め、<b>ド・ラーム作用素</b>という。</p>
                <BlockMath math="D = d + d^* : \Omega^{\mathrm{ev}}(M) \to \Omega^{\mathrm{odd}}(M)" />
            </ContentBox>

            <ContentBox type="example" title="Example 9.1-3 (円周上のド・ラーム作用素)">
                <p><InlineMath math="M = S^1" />（座標 <InlineMath math="x" />）では、<InlineMath math="\Omega^{\mathrm{ev}} = \{f\}" />、<InlineMath math="\Omega^{\mathrm{odd}} = \{g\,dx\}" /> で、<InlineMath math="d f = f'dx" />、<InlineMath math="d^*(g\,dx) = -g'" /> である。したがって、<InlineMath math="D f = f'\,dx" />（<InlineMath math="d^*f = 0" />）で、<InlineMath math="D^*(g\,dx) = -g'" /> で、<InlineMath math="\Delta f = -f''" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">これらの作用素の主シンボルを計算します。余接ベクトル <InlineMath math="\xi" /> に対し、<InlineMath math="\iota_\xi" /> は、計量で <InlineMath math="\xi" /> に対応するベクトルとの縮約です。</p>

            <ContentBox type="proposition" title="Proposition 9.1-2 (ラプラシアンとド・ラーム作用素は楕円型)">
                <p>(1) <InlineMath math="\sigma_2(\Delta)(x,\xi) = |\xi|^2\,\mathrm{id}" /> で、<InlineMath math="\Delta" /> は楕円型である。</p>
                <p>(2) <InlineMath math="\sigma_1(D)(x,\xi) = i(\xi\wedge - \iota_\xi)" /> で、<InlineMath math="D" /> は楕円型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\sigma_1(d)(\xi) = i\,\xi\wedge" /> で、Proposition 9.1-1 (3) により、<InlineMath math="\sigma_1(d^*)(\xi) = (i\,\xi\wedge)^* = -i\,\iota_\xi" /> である。<InlineMath math="\iota_\xi" /> は反微分なので、微分形式 <InlineMath math="\eta" /> に対し、<InlineMath math="\iota_\xi(\xi\wedge\eta) = |\xi|^2\eta - \xi\wedge\iota_\xi\eta" /> が成り立つ。つまり、次が成り立つ。</p>
                <BlockMath math="\xi\wedge\iota_\xi + \iota_\xi\,\xi\wedge = |\xi|^2" />
                <p>(1) Proposition 9.1-1 (2) により、<InlineMath math="\sigma_2(\Delta) = (i\xi\wedge)(-i\iota_\xi) + (-i\iota_\xi)(i\xi\wedge) = \xi\wedge\iota_\xi + \iota_\xi\xi\wedge = |\xi|^2" /> である。</p>
                <p>(2) <InlineMath math="\sigma_1(D) = i(\xi\wedge - \iota_\xi)" /> の2乗は、<InlineMath math="\xi\wedge\xi\wedge = 0" />、<InlineMath math="\iota_\xi\iota_\xi = 0" /> を使って、次のとおりである。</p>
                <BlockMath math="\sigma_1(D)^2 = -\big(-\xi\wedge\iota_\xi - \iota_\xi\xi\wedge\big) = |\xi|^2" />
                <p><InlineMath math="\xi\wedge" /> も <InlineMath math="\iota_\xi" /> も次数の偶奇を変えるので、<InlineMath math="\sigma_1(D)" /> は <InlineMath math="\Lambda^{\mathrm{ev}} \to \Lambda^{\mathrm{odd}}" /> と <InlineMath math="\Lambda^{\mathrm{odd}} \to \Lambda^{\mathrm{ev}}" /> の2つの写像を与え、その合成はどちらの順でも <InlineMath math="|\xi|^2" /> 倍である。よって、<InlineMath math="\xi \ne 0" /> で、<InlineMath math="\Lambda^{\mathrm{ev}} \to \Lambda^{\mathrm{odd}}" /> の写像は、逆写像をもち、同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体例として、ドルボー作用素を見ます。</p>

            <ContentBox type="example" title="Example 9.1-4 (ドルボー作用素)">
                <p>リーマン面 <InlineMath math="\Sigma" /> 上の複素直線束 <InlineMath math="L" /> の、<InlineMath math="\bar\partial_L : \Gamma(L) \to \Gamma(L\otimes\overline{T^*\Sigma})" />（座標 <InlineMath math="z = x + iy" /> で <InlineMath math="s \mapsto \partial_{\bar z}s\,d\bar z" />）は、1階の作用素で、主シンボルは <InlineMath math="\xi = \xi_1dx + \xi_2dy" /> に対し、<InlineMath math="\tfrac{i}{2}(\xi_1 + i\xi_2)" /> の定数倍である。<InlineMath math="\xi \ne 0" /> のとき <InlineMath math="\xi_1 + i\xi_2 \ne 0" /> なので、<InlineMath math="\bar\partial_L" /> は楕円型である（<InlineMath math="1" /> 次元の複素ベクトル束の間の写像）。</p>
            </ContentBox>
            <p className="leading-relaxed">補足を述べます。</p>

            <ContentBox type="remark" title="ディラック作用素と指数の対象">
                <p>ド・ラーム作用素 <InlineMath math="D = d + d^*" /> は、2乗が <InlineMath math="\Delta" /> であるような1階の作用素（ディラック型作用素）の、典型例です。スピン多様体上のスピノル束には、クリフォード代数の作用による、ディラック作用素 <InlineMath math="D_{\mathrm{spin}}" /> があり、<InlineMath math="D_{\mathrm{spin}}^2 = \nabla^*\nabla + \tfrac{s}{4}" /> を満たします（リヒネロヴィッツの公式）。これらの構成の詳細は省略し、第9.4節で、ド・ラーム作用素、符号数作用素、ドルボー作用素の3つを用います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>微分作用素の主シンボルは、最高階の係数から定まり、合成と随伴に整合する（Definition 9.1-2、Proposition 9.1-1）。</li>
                    <li>主シンボルがすべての <InlineMath math="\xi \ne 0" /> で同型のとき、楕円型という。</li>
                    <li>ホッジ・ラプラシアン、ド・ラーム作用素、ドルボー作用素は楕円型である（Proposition 9.1-2、Example 9.1-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
