import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HodgeLaplacianAndHarmonicForms() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">微分積分学で、関数 <InlineMath math="f" /> のラプラシアン <InlineMath math="\Delta f = \sum\partial_i^2f" /> は、「平均値からのずれ」を測る、最も基本的な 2 階の作用素でした。これを、リーマン多様体上の微分形式に拡張したのが、<b>ホッジ＝ラプラシアン</b>です。前の節で、外微分 <InlineMath math="d" /> とその随伴 <InlineMath math="\delta" /> が揃ったので、<InlineMath math="d\delta + \delta d" /> を考えれば、自然に <InlineMath math="k" /> 形式へのラプラシアンが得られます。</p>

            <p className="leading-relaxed">この節の目標は 3 つです。1 つ目は、ホッジ＝ラプラシアンの基本性質（<InlineMath math="d" />、<InlineMath math="\delta" />、<InlineMath math="\star" /> との可換性、自己随伴性）を示すことです。2 つ目は、これで零になる形式、すなわち<b>調和形式</b>が、閉かつ余閉（よへい）な形式と一致することを証明することです。3 つ目は、関数に作用したとき、ホッジ＝ラプラシアンが（符号を除いて）ラプラス＝ベルトラミ作用素に一致することを確かめることです。調和形式の有限次元性とコホモロジーとの関係は、次の節以降で扱います。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ホッジ＝ラプラシアン</h2>

            <p className="leading-relaxed"><InlineMath math="d" /> は次数を上げ、<InlineMath math="\delta" /> は次数を下げます。どちらも、次数を変えるので、そのまま 2 乗しても <InlineMath math="0" /> ですが（<InlineMath math="dd = 0" />、<InlineMath math="\delta\delta = 0" />）、<InlineMath math="d\delta" /> と <InlineMath math="\delta d" /> は、次数を変えない 2 階の作用素になります。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (ホッジ＝ラプラシアン)">
                <p><InlineMath math="\Omega^k(M) \to \Omega^k(M)" /> の 2 階の作用素</p>
                <BlockMath math="\Delta_H = d\delta + \delta d" />
                <p>を、<b>ホッジ＝ラプラシアン（Hodge Laplacian）</b>という。ホッジ＝ド・ラーム・ラプラシアン（Hodge–de Rham Laplacian）ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (平坦空間のホッジ＝ラプラシアン)">
                <p><InlineMath math="\mathbb{R}^n" />（標準計量）の <InlineMath math="k" /> 形式 <InlineMath math="\displaystyle \omega = \sum_If_I\,dx^I" /> に対し、Proposition 1.1-3 により、<InlineMath math="\displaystyle d = \sum_idx^i \wedge \partial_i" />、<InlineMath math="\displaystyle \delta = -\sum_j\iota_{\partial_j}\partial_j" /> である。<InlineMath math="\displaystyle d\delta\omega = -\sum_{i,j}dx^i \wedge \iota_{\partial_j}\partial_i\partial_j\omega" />、<InlineMath math="\displaystyle \delta d\omega = -\sum_{i,j}\iota_{\partial_j}(dx^i \wedge \partial_i\partial_j\omega)" /> である。外積と内部積の関係 <InlineMath math="\iota_{\partial_j}(dx^i \wedge \eta) + dx^i \wedge \iota_{\partial_j}\eta = \delta_{ij}\eta" /> を使うと、両者の和は、次のようになる。</p>
                <BlockMath math="\Delta_H\omega = -\sum_{i,j}\delta_{ij}\,\partial_i\partial_j\omega = -\sum_j\partial_j^2\omega" />
                <p>したがって、<InlineMath math="\displaystyle \Delta_H\omega = \sum_I\bigl(-\sum_j\partial_j^2f_I\bigr)dx^I" /> で、各成分に <InlineMath math="-\Delta" /> を作用させたものである。例えば <InlineMath math="\omega = xy\,dz" /> なら、<InlineMath math="\Delta_H\omega = 0" /> である。<InlineMath math="\omega = x^2\,dz" /> なら、<InlineMath math="\Delta_H\omega = -2\,dz" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">ホッジ＝ラプラシアンの基本性質を、次の命題にまとめます。(1) は、ホッジ理論でホッジ＝ラプラシアンが「<InlineMath math="d" /> と整合している」ことを表し、(3) は、<InlineMath math="k" /> 形式の理論と <InlineMath math="(n-k)" /> 形式の理論の対称性を表します。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (ホッジ＝ラプラシアンの基本性質)">
                <p>閉じた向きづけられたリーマン多様体上で、次が成り立つ。</p>
                <p>(1) <InlineMath math="d\Delta_H = \Delta_Hd" />、<InlineMath math="\delta\Delta_H = \Delta_H\delta" /> である。</p>
                <p>(2) <InlineMath math="k" /> 形式 <InlineMath math="\alpha, \beta" /> に対し、次が成り立つ。特に、<InlineMath math="\Delta_H" /> は対称で、<InlineMath math="(\Delta_H\alpha, \alpha) \ge 0" /> である。</p>
                <BlockMath math="(\Delta_H\alpha, \beta) = (d\alpha, d\beta) + (\delta\alpha, \delta\beta) = (\alpha, \Delta_H\beta)" />
                <p>(3) <InlineMath math="\star\Delta_H = \Delta_H\star" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="dd = 0" /> より、<InlineMath math="d\Delta_H = d\delta d = \Delta_Hd" /> である。<InlineMath math="\delta\delta = 0" /> より、<InlineMath math="\delta\Delta_H = \delta d\delta = \Delta_H\delta" /> である。</p>
                <p>(2) Theorem 1.1-1 により、<InlineMath math="(d\delta\alpha, \beta) = (\delta\alpha, \delta\beta)" />、<InlineMath math="(\delta d\alpha, \beta) = (d\alpha, d\beta)" /> である。和をとると、前半の等号を得る。右辺は <InlineMath math="\alpha, \beta" /> について対称なので、<InlineMath math="(\Delta_H\alpha, \beta) = (\alpha, \Delta_H\beta)" /> である。<InlineMath math="\beta = \alpha" /> とおくと、<InlineMath math="(\Delta_H\alpha, \alpha) = \|d\alpha\|^2 + \|\delta\alpha\|^2 \ge 0" /> である。</p>
                <p>(3) Proposition 1.1-1 (2) により、<InlineMath math="\star" /> は <InlineMath math="L^2" /> ノルムを保つ。Proposition 1.1-2 の <InlineMath math="d\star = (-1)^k\star\delta" /> と <InlineMath math="\delta\star = (-1)^{k+1}\star d" /> から、<InlineMath math="k" /> 形式 <InlineMath math="\alpha, \beta" /> に対し、<InlineMath math="(d\star\alpha, d\star\beta) = (\star\delta\alpha, \star\delta\beta) = (\delta\alpha, \delta\beta)" /> で、同様に <InlineMath math="(\delta\star\alpha, \delta\star\beta) = (d\alpha, d\beta)" /> である（符号は 2 乗で消える）。したがって、(2) により、<InlineMath math="(\Delta_H\star\alpha, \star\beta) = (\delta\alpha, \delta\beta) + (d\alpha, d\beta) = (\Delta_H\alpha, \beta) = (\star\Delta_H\alpha, \star\beta)" /> である。<InlineMath math="\star: \Omega^k \to \Omega^{n-k}" /> は全射なので、<InlineMath math="\Delta_H\star\alpha = \star\Delta_H\alpha" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">命題を、最も簡単な閉多様体である円周で確かめます。</p>

            <ContentBox type="example" title="Example 1.2-2 (円周)">
                <p><InlineMath math="S^1 = \mathbb{R}/2\pi\mathbb{Z}" /> で、<InlineMath math="\omega = f(\theta)\,d\theta" /> とする。<InlineMath math="\delta\omega = -f'" /> なので、<InlineMath math="\Delta_H\omega = d\delta\omega = -f''\,d\theta" /> である（<InlineMath math="d\omega = 0" />）。関数 <InlineMath math="f" /> に対しては、<InlineMath math="\Delta_Hf = \delta df = -f''" /> である。<InlineMath math="\star(f\,d\theta) = f" /> なので、<InlineMath math="\star\Delta_H(f\,d\theta) = -f'' = \Delta_H(\star(f\,d\theta))" /> で、(3) が確かめられる。また、<InlineMath math="d\Delta_Hf = -f'''\,d\theta = \Delta_H(df)" /> で、(1) も成り立つ。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">調和形式</h2>

            <p className="leading-relaxed"><InlineMath math="\Delta_H" /> は、ベクトル空間 <InlineMath math="\Omega^k(M)" /> 上の自己随伴で非負な作用素なので、その零空間が、全体の構造を決めます。これが調和形式です。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (調和形式)">
                <p><InlineMath math="\Delta_H\alpha = 0" /> を満たす <InlineMath math="k" /> 形式 <InlineMath math="\alpha" /> を、<b>調和形式（harmonic form）</b>という。調和 <InlineMath math="k" /> 形式全体のなすベクトル空間を <InlineMath math="\mathcal{H}^k(M)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (平坦トーラスの調和形式)">
                <p><InlineMath math="T^n = \mathbb{R}^n/(2\pi\mathbb{Z})^n" />（平坦計量）では、Example 1.2-1 により、<InlineMath math="k" /> 形式 <InlineMath math="\sum f_I\,dx^I" /> が調和であることは、各成分 <InlineMath math="f_I" /> が <InlineMath math="\Delta f_I = 0" /> を満たすことと同値である。閉多様体上の調和関数は定数なので（4-7 微分幾何II の Corollary 2.4-1）、<InlineMath math="f_I" /> は定数で、<InlineMath math="\mathcal{H}^k(T^n) = \mathrm{span}\{dx^I : |I| = k\}" /> である。<InlineMath math="\dim\mathcal{H}^k(T^n) = \binom{n}{k}" /> である。</p>
                <p>例えば、<InlineMath math="T^2" /> では、<InlineMath math="\mathcal{H}^0 = \mathbb{R}" />、<InlineMath math="\mathcal{H}^1 = \mathrm{span}\{dx, dy\}" />（2 次元）、<InlineMath math="\mathcal{H}^2 = \mathbb{R}\,dx \wedge dy" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">調和形式は、定義では <InlineMath math="\Delta_H\alpha = 0" /> という 2 階の方程式ですが、実は、1 階の 2 つの方程式 <InlineMath math="d\alpha = 0" /> と <InlineMath math="\delta\alpha = 0" /> と同値です。この同値は、閉多様体のコンパクト性（部分積分で境界項が出ないこと）を使います。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (調和形式の特徴づけ)">
                <p>閉じた向きづけられたリーマン多様体上の <InlineMath math="k" /> 形式 <InlineMath math="\alpha" /> について、次の 2 つは同値である。</p>
                <p>(1) <InlineMath math="\Delta_H\alpha = 0" /> である。</p>
                <p>(2) <InlineMath math="d\alpha = 0" /> かつ <InlineMath math="\delta\alpha = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2) ⇒ (1) は、<InlineMath math="\Delta_H = d\delta + \delta d" /> から明らかである。(1) ⇒ (2) を示す。Proposition 1.2-1 (2) により、次が成り立つ。</p>
                <BlockMath math="0 = (\Delta_H\alpha, \alpha) = \|d\alpha\|^2 + \|\delta\alpha\|^2" />
                <p>右辺の両項は非負なので、<InlineMath math="\|d\alpha\| = \|\delta\alpha\| = 0" /> で、<InlineMath math="\alpha" /> は滑らかなので <InlineMath math="d\alpha = 0" />、<InlineMath math="\delta\alpha = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この同値を、トーラス上の具体的な 1 形式で確かめます。閉だけ、または余閉だけでは、調和にならないことに注意します。</p>

            <ContentBox type="example" title="Example 1.2-4 (両方の条件が必要なこと)">
                <p><InlineMath math="T^2 = (\mathbb{R}/2\pi\mathbb{Z})^2" /> 上で、<InlineMath math="\alpha = \cos x\,dx = d(\sin x)" /> は閉である。しかし <InlineMath math="\delta\alpha = -\partial_x\cos x = \sin x \ne 0" /> なので、調和ではない。実際に <InlineMath math="\Delta_H\alpha = d\delta\alpha = \cos x\,dx \ne 0" /> である。</p>
                <p>一方、<InlineMath math="\beta = \sin y\,dx" /> は <InlineMath math="\delta\beta = -\partial_x\sin y = 0" /> で余閉だが、<InlineMath math="d\beta = \cos y\,dy \wedge dx \ne 0" /> なので調和ではない。<InlineMath math="\Delta_H\beta = \delta d\beta = \sin y\,dx \ne 0" />（Example 1.2-1 の <InlineMath math="-\partial_y^2" /> による）である。</p>
                <p><InlineMath math="a\,dx + b\,dy" />（<InlineMath math="a, b" /> は定数）は、閉かつ余閉で、調和である（Example 1.2-3）。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">関数に対するホッジ＝ラプラシアンとスター作用素</h2>

            <p className="leading-relaxed">次数が <InlineMath math="0" /> のとき、ホッジ＝ラプラシアンは、すでに知っている作用素に一致します。符号に注意して、確認します。リーマン幾何学の基礎では、関数の <InlineMath math="\Delta" /> を <InlineMath math="\Delta f = \mathrm{div}\,\mathrm{grad}\,f" /> と定義しました。この符号では、<InlineMath math="\Delta" /> は非正の作用素ですが、<InlineMath math="\Delta_H" /> は非負です。</p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (関数のホッジ＝ラプラシアン)">
                <p>滑らかな関数 <InlineMath math="f" /> に対し、<InlineMath math="\Delta_Hf = -\Delta f" /> である。ここで <InlineMath math="\Delta f = \mathrm{div}\,\mathrm{grad}\,f = \mathrm{tr}\,\mathrm{Hess}\,f" /> はラプラス＝ベルトラミ作用素である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>関数では <InlineMath math="\delta f = 0" /> なので、<InlineMath math="\Delta_Hf = \delta df" /> である。Proposition 1.1-3 により、<InlineMath math="\displaystyle \delta(df) = -\sum_i\iota_{e_i}\nabla_{e_i}df = -\sum_i(\nabla_{e_i}df)(e_i) = -\mathrm{tr}\,\nabla df = -\mathrm{tr}\,\mathrm{Hess}\,f = -\Delta f" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題を、球面上の関数で確かめます。</p>

            <ContentBox type="example" title="Example 1.2-5 (球面上の座標関数)">
                <p>単位球面 <InlineMath math="S^n \subset \mathbb{R}^{n+1}" /> 上で、<InlineMath math="f(x) = x_1" /> とする。<InlineMath math="S^n" /> の測地線 <InlineMath math="\gamma" /> に対し、<InlineMath math="\gamma'' = -\gamma" /> なので、<InlineMath math="(f \circ \gamma)'' = (\gamma'')_1 = -\gamma_1 = -f(\gamma)" /> である。したがって、<InlineMath math="\mathrm{Hess}\,f(\gamma', \gamma') = -f|\gamma'|^2" /> で、対称 2 次形式は 2 次形式で決まるので、<InlineMath math="\mathrm{Hess}\,f = -f\,g" /> である。トレースをとると、<InlineMath math="\Delta f = -nf" /> で、<InlineMath math="\Delta_Hf = nf" /> である。</p>
                <p><InlineMath math="S^2" /> では、<InlineMath math="f = z" />（高さ関数）で、<InlineMath math="\Delta_Hf = 2f" /> である。これは、<InlineMath math="l = 1" /> の球面調和関数の固有値 <InlineMath math="l(l+1) = 2" /> に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、<InlineMath math="\star" /> が調和形式の空間に与える効果を調べます。これは、次の節以降で重要になる、ポアンカレ双対性の最初の形です。</p>

            <ContentBox type="proposition" title="Proposition 1.2-3 (調和形式とスター作用素)">
                <p>閉じた向きづけられたリーマン多様体上で、<InlineMath math="\star" /> は <InlineMath math="\mathcal{H}^k(M)" /> から <InlineMath math="\mathcal{H}^{n-k}(M)" /> への同型を与える。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\alpha \in \mathcal{H}^k" /> なら、Proposition 1.2-1 (3) により、<InlineMath math="\Delta_H\star\alpha = \star\Delta_H\alpha = 0" /> なので、<InlineMath math="\star\alpha \in \mathcal{H}^{n-k}" /> である。Proposition 1.1-1 (3) により、<InlineMath math="\star\star = \pm1" /> なので、<InlineMath math="\star: \mathcal{H}^{n-k} \to \mathcal{H}^k" /> が逆写像（の <InlineMath math="\pm" /> 倍）を与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次数が /usr/bin/bash<InlineMath math=" と " /> の場合を、この同型で調べます。</p>

            <ContentBox type="example" title={<span>Example 1.2-6 (次数 <InlineMath math="0" /> と <InlineMath math="n" /> の調和形式)</span>}>
                <p><InlineMath math="M" /> が連結なら、<InlineMath math="\mathcal{H}^0(M) = \mathbb{R}" />（定数関数）である。実際に、<InlineMath math="\Delta_Hf = 0" /> なら <InlineMath math="\Delta f = 0" /> で、<InlineMath math="f" /> は定数である（Example 1.2-3 と同じ議論）。Proposition 1.2-3 により、<InlineMath math="\mathcal{H}^n(M) = \mathbb{R}\,\mathrm{vol}_g" /> である。</p>
                <p><InlineMath math="T^n" /> では、<InlineMath math="\mathcal{H}^n = \mathbb{R}\,dx^1 \wedge \cdots \wedge dx^n" /> で、Example 1.2-3 の <InlineMath math="\binom{n}{n} = 1" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">調和形式の空間が有限次元であることは、まだ示していません。それは、次の節で、楕円型作用素の一般論から得られます。</p>

            <ContentBox type="remark" title="ラプラシアンの符号と記号について">
                <p>この章の <InlineMath math="\Delta_H" /> は非負な作用素ですが、関数に対する <InlineMath math="\Delta = \mathrm{div}\,\mathrm{grad}" /> は非正です。そのため、第 2 章以降（スペクトル理論、調和写像、ヤマベ問題、リッチフロー）では、関数のラプラシアンには、<InlineMath math="\Delta" /> を使います。固有値問題は <InlineMath math="\Delta\varphi = -\lambda\varphi" />（<InlineMath math="\lambda \ge 0" />）という形に書きます。4-7 微分幾何II の Definition 9.1-3 では、ホッジ＝ラプラシアンを <InlineMath math="\Delta" /> と書いているので、他の本や科目と照らし合わせるときは、符号と記号を確かめてください。</p>
                <p>また、ホッジ＝ラプラシアンは、関数の場合に限らず、各点で「平均値からのずれ」を測る作用素の一般化ですが、ベクトル値の関数に作用する <InlineMath math="\nabla^*\nabla" />（ボホナー・ラプラシアン）とは、曲率の項だけ違います。この差が、§1.4 のヴァイツェンベック公式の内容です。</p>
            </ContentBox>

            <p className="leading-relaxed">調和形式は、<InlineMath math="\Delta_H" /> の零空間で、閉かつ余閉な形式のことでした。次の節では、これに加えて、任意の形式が、調和形式、完全形式、余完全形式の 3 つの直交する部分に分解できることを示します。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ホッジ＝ラプラシアン <InlineMath math="\Delta_H = d\delta + \delta d" /> は、<InlineMath math="d" />、<InlineMath math="\delta" />、<InlineMath math="\star" /> と可換で、自己随伴かつ非負である。</li>
                    <li>閉多様体上では、<InlineMath math="\Delta_H\alpha = 0" /> は <InlineMath math="d\alpha = 0" /> かつ <InlineMath math="\delta\alpha = 0" /> と同値である。この形式を調和形式といい、その空間を <InlineMath math="\mathcal{H}^k" /> と書く。</li>
                    <li>平坦トーラス <InlineMath math="T^n" /> では、<InlineMath math="\mathcal{H}^k" /> は定数係数の <InlineMath math="k" /> 形式全体で、次元は <InlineMath math="\binom{n}{k}" /> である。</li>
                    <li>関数に対しては、<InlineMath math="\Delta_H = -\Delta" />（<InlineMath math="\Delta = \mathrm{div}\,\mathrm{grad}" />）である。</li>
                    <li><InlineMath math="\star: \mathcal{H}^k \to \mathcal{H}^{n-k}" /> は同型である。連結なら、<InlineMath math="\mathcal{H}^0 = \mathbb{R}" />、<InlineMath math="\mathcal{H}^n = \mathbb{R}\,\mathrm{vol}_g" /> である。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
