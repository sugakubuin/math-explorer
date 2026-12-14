import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SchwarzPickLemma() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">シュワルツの補題は、原点を固定する写像について述べていました。自己同型で座標を取り替えると、この仮定は不要になります。得られる結論は、正則写像は双曲距離を増やさない、という幾何学的な主張です。</p>

            <p className="leading-relaxed">まず不等式の形で主張を述べ、次にそれを距離の言葉に翻訳します。最後に、曲率を使った一般化を紹介します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">原点は円板の中で特別な点ではありません。自己同型でどの点も原点に移せるので、シュワルツの補題は任意の2点についての主張に書き直せます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">シュワルツ＝ピック補題</h2>

            <ContentBox type="theorem" title="Theorem 6.3-1 (シュワルツ＝ピックの補題)">
                <p><InlineMath math="f : \mathbb{D} \to \mathbb{D}" /> を正則とする。<InlineMath math="z, w \in \mathbb{D}" /> に対して次が成り立つ。</p>
                <BlockMath math="\left|\frac{f(z) - f(w)}{1 - \overline{f(w)}f(z)}\right| \le \left|\frac{z - w}{1 - \overline{w}z}\right|" />
                <p>また、すべての <InlineMath math="z" /> で次が成り立つ。</p>
                <BlockMath math="\frac{|f'(z)|}{1 - |f(z)|^2} \le \frac{1}{1 - |z|^2}" />
                <p>ある <InlineMath math="z \ne w" /> での第1式の等号、またはある1点での第2式の等号があれば、<InlineMath math="f \in \mathrm{Aut}(\mathbb{D})" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi_a(z) = (z-a)/(1-\overline{a}z)" /> とし、<InlineMath math="h = \varphi_{f(w)} \circ f \circ \varphi_w^{-1}" /> とおく。<InlineMath math="h" /> は <InlineMath math="\mathbb{D}" /> の自己写像で <InlineMath math="h(0) = 0" /> である。<InlineMath math="|h(\zeta)| \le |\zeta|" /> に <InlineMath math="\zeta = \varphi_w(z)" /> を代入すると第1式を得る。また <InlineMath math="h'(0)" /> を合成の微分則で計算すると</p>
                <BlockMath math="h'(0) = \frac{f'(w)\,(1 - |w|^2)}{1 - |f(w)|^2}" />
                <p>で、<InlineMath math="|h'(0)| \le 1" /> が第2式である。等号があれば Theorem 6.1-1 より <InlineMath math="h" /> は回転で、<InlineMath math="f" /> は自己同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">第2式の左辺は、双曲計量で測った拡大率です。</p>

            <ContentBox type="example" title="Example 6.3-1 (2乗写像)">
                <p><InlineMath math="f(z) = z^2" /> の双曲的な拡大率は</p>
                <BlockMath math="\frac{|f'(z)|(1-|z|^2)}{1-|f(z)|^2} = \frac{2|z|}{1+|z|^2}" />
                <p>である。これは <InlineMath math="|z| < 1" /> で <InlineMath math="1" /> より小さく、円周に近づくと <InlineMath math="1" /> に近づく。</p>
            </ContentBox>
            <p className="leading-relaxed">不等式は、写像の前後で2点の間の隔たりを比べた形をしています。双曲計量を使うと、この意味が直接読み取れます。</p>

            <p className="leading-relaxed">幾何学の言葉で言い直します。</p>

            <ContentBox type="corollary" title="Corollary 6.3-1 (双曲的な縮小性)">
                <p>正則写像 <InlineMath math="f : \mathbb{D} \to \mathbb{D}" /> は、曲線の双曲的な長さを増やさない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 6.3-1 の第2式より</p>
                <BlockMath math="\int \frac{2|f'(\gamma)|\,|\gamma'|}{1-|f(\gamma)|^2}\,dt \le \int\frac{2|\gamma'|}{1-|\gamma|^2}\,dt" />
                <p>である。左辺が <InlineMath math="f \circ \gamma" /> の長さである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">縮小性から、固定点についての結論が得られます。</p>

            <ContentBox type="corollary" title="Corollary 6.3-2 (固定点の個数)">
                <p>正則写像 <InlineMath math="f : \mathbb{D} \to \mathbb{D}" /> が2つ以上の固定点をもてば、恒等写像である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a \ne b" /> を固定点とすると、Theorem 6.3-1 の第1式で等号が成り立つので <InlineMath math="f \in \mathrm{Aut}(\mathbb{D})" /> である。<InlineMath math="a" /> を原点に移すと <InlineMath math="f" /> は回転になり、<InlineMath math="0" /> でない固定点をもつ回転は恒等写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">固定点が1つの場合は、反復の挙動もわかります。</p>

            <ContentBox type="example" title="Example 6.3-2 (反復の収束)">
                <p><InlineMath math="f(z) = z/2 + z^2/4" /> は <InlineMath math="\mathbb{D}" /> の自己写像で <InlineMath math="f(0) = 0" /> である。<InlineMath math="|f(z)| \le |z|(2+|z|)/4 \le (3/4)|z|" /> なので、反復 <InlineMath math="f^{n}(z)" /> は <InlineMath math="0" /> に収束する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ここまでの議論は、円板の自己同型を使う代数的なものでした。同じ結論は、曲率という微分幾何の量を比較することでも得られ、より広い状況に通用します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">曲率による一般化</h2>
            <p className="leading-relaxed">アールフォルスは、シュワルツ＝ピックの補題が曲率の比較から従うことを見いだしました。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (アールフォルスの補題)">
                <p><InlineMath math="\mathbb{D}" /> 上の <InlineMath math="C^2" /> 級共形計量 <InlineMath math="\mu|dz|" /> の曲率が <InlineMath math="-1" /> 以下ならば、<InlineMath math="\lambda = 2/(1-|z|^2)" /> に対して次が成り立つ。</p>
                <BlockMath math="\mu \le \lambda" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="0 < r < 1" /> に対し、半径 <InlineMath math="r" /> の円板の曲率 <InlineMath math="-1" /> の計量 <InlineMath math="\lambda_r = 2r/(r^2 - |z|^2)" /> を考える。<InlineMath math="v = \log\mu - \log\lambda_r" /> は、<InlineMath math="|z| \to r" /> で <InlineMath math="-\infty" /> に近づくので、内部のある点で最大値をとる。そこで <InlineMath math="\Delta v \le 0" /> である。一方、曲率の仮定より <InlineMath math="\Delta\log\mu \ge \mu^2" /> で、<InlineMath math="\Delta\log\lambda_r = \lambda_r^2" /> だから</p>
                <BlockMath math="0 \ge \Delta v \ge \mu^2 - \lambda_r^2" />
                <p>となる。よって最大点で <InlineMath math="v \le 0" />、したがって全体で <InlineMath math="\mu \le \lambda_r" /> である。<InlineMath math="r \to 1" /> とする。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">正則写像 <InlineMath math="f" /> で計量を引き戻すと、<InlineMath math="f' \ne 0" /> の点で曲率は変わりません。これが Theorem 6.3-1 の第2式の別証明になります。</p>

            <ContentBox type="example" title="Example 6.3-3 (整関数への帰結)">
                <p><InlineMath math="\mathbb{C}" /> に曲率 <InlineMath math="-1" /> 以下の共形計量は存在しない。実際、半径 <InlineMath math="R" /> の円板で同じ議論をすると <InlineMath math="\mu(z) \le 2R/(R^2 - |z|^2)" /> で、<InlineMath math="R \to \infty" /> とすると <InlineMath math="\mu = 0" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ピカールの定理への道">
                <p>最後の例は、強い結論を含んでいます。<InlineMath math="\mathbb{C} \setminus \{0, 1\}" /> には曲率が <InlineMath math="-1" /> 以下の完備な計量が構成できます。整関数が <InlineMath math="0, 1" /> をとらなければ、その計量を引き戻すと <InlineMath math="\mathbb{C}" /> に負曲率の計量が現れ、矛盾します。これがピカールの小定理の微分幾何学的な証明です。第8章では、正規族による別の証明を与えます。</p>
            </ContentBox>
            <p className="leading-relaxed">正則写像は双曲的な距離を増やさないという形で、シュワルツの補題は幾何学の主張になりました。この見方は、値を除外する関数の性質を調べるときにも役立ちます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>円板の正則自己写像は双曲距離と双曲的長さを増やさない（Theorem 6.3-1、Corollary 6.3-1）。</li>
                    <li>恒等でない自己写像の固定点は高々1つである（Corollary 6.3-2）。</li>
                    <li>曲率 <InlineMath math="-1" /> 以下の計量は双曲計量を超えない（Theorem 6.3-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
