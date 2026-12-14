import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SchwarzLemmaAndConsequences() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">単位円板から単位円板への正則写像は、驚くほど強い制約を受けます。その出発点がシュワルツの補題です。本節では補題を改めて述べ、そこから導かれる評価を紹介します。この章全体で、この補題を幾何学の言葉に翻訳していきます。</p>

            <p className="leading-relaxed">補題そのものは短い主張ですが、そこから導かれる事柄は多岐にわたります。自己同型の決定と、実部からの評価の2つを取り上げます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">単位円板の中では、正則関数は自由に振る舞えません。値が円板に収まるという条件だけで、原点の近くでの拡大の割合が決まってしまいます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">シュワルツの補題</h2>

            <ContentBox type="theorem" title="Theorem 6.1-1 (シュワルツの補題)">
                <p><InlineMath math="f : \mathbb{D} \to \mathbb{D}" /> を正則で <InlineMath math="f(0) = 0" /> とする。すべての <InlineMath math="z \in \mathbb{D}" /> で</p>
                <BlockMath math="\begin{aligned} |f(z)| &\le |z|, \\ |f'(0)| &\le 1 \end{aligned}" />
                <p>が成り立つ。ある <InlineMath math="z \ne 0" /> で <InlineMath math="|f(z)| = |z|" /> となるか、<InlineMath math="|f'(0)| = 1" /> ならば、</p>
                <BlockMath math="f(z) = e^{i\theta}z" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(z) = f(z)/z" />（<InlineMath math="g(0) = f'(0)" />）は <InlineMath math="\mathbb{D}" /> で正則である。<InlineMath math="|z| = r < 1" /> では <InlineMath math="|g| \le 1/r" /> なので、最大値原理より <InlineMath math="|z| \le r" /> でも同じである。<InlineMath math="r \to 1" /> として <InlineMath math="|g| \le 1" /> を得る。等号条件が成り立てば <InlineMath math="|g|" /> が内部で最大値 <InlineMath math="1" /> をとるので、<InlineMath math="g" /> は絶対値 <InlineMath math="1" /> の定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">原点で高い位数の零点をもつと、評価はさらに強くなります。</p>

            <ContentBox type="corollary" title="Corollary 6.1-1 (高位の零点)">
                <p><InlineMath math="f : \mathbb{D} \to \mathbb{D}" /> が原点に <InlineMath math="m" /> 位以上の零点をもてば、次が成り立つ。</p>
                <BlockMath math="|f(z)| \le |z|^m" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g(z) = f(z)/z^m" /> は正則である。<InlineMath math="|z| = r" /> で <InlineMath math="|g| \le r^{-m}" /> だから、最大値原理と <InlineMath math="r \to 1" /> により <InlineMath math="|g| \le 1" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">不等式の等号が成り立つ場合が完全にわかることは、写像を分類するときに非常に強力です。これを使うと、円板の対称性がすべて書き出せます。</p>

            <p className="leading-relaxed">円板の自己同型は、この補題で完全に決まります。</p>

            <ContentBox type="theorem" title="Theorem 6.1-2 (円板の自己同型)">
                <p><InlineMath math="\mathrm{Aut}(\mathbb{D})" /> の元は</p>
                <BlockMath math="f(z) = e^{i\theta}\,\frac{z - a}{1 - \overline{a}z} \quad (a \in \mathbb{D})" />
                <p>の形に限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi_a(z) = (z-a)/(1-\overline{a}z)" /> は、恒等式</p>
                <BlockMath math="1 - |\varphi_a(z)|^2 = \frac{(1-|a|^2)(1-|z|^2)}{|1-\overline{a}z|^2}" />
                <p>より <InlineMath math="\mathbb{D}" /> の自己同型である。<InlineMath math="f \in \mathrm{Aut}(\mathbb{D})" /> で <InlineMath math="f(a) = 0" /> とすると、<InlineMath math="h = f \circ \varphi_a^{-1}" /> は原点を固定する自己同型である。<InlineMath math="h" /> と <InlineMath math="h^{-1}" /> に Theorem 6.1-1 を使うと <InlineMath math="|h(w)| = |w|" /> となり、<InlineMath math="h" /> は回転である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この恒等式は、次節の双曲計量の不変性でも使います。</p>

            <ContentBox type="example" title="Example 6.1-1 (2点を移す自己同型)">
                <p><InlineMath math="0" /> を <InlineMath math="1/2" /> に移し、原点での微分が正の自己同型は <InlineMath math="f(z) = (z + 1/2)/(1 + z/2) = (2z+1)/(2+z)" /> である。<InlineMath math="f'(0) = 3/4 = 1 - |1/2|^2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ここまでは、値が円板に収まる関数を扱いました。値の範囲を半平面にした場合も、1次分数変換を介して同じ補題が使えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">実部による評価</h2>
            <p className="leading-relaxed">円板への写像を実部の評価に読み替えると、整関数の増大を調べる道具が得られます。</p>

            <ContentBox type="theorem" title="Theorem 6.1-3 (ボレル＝カラテオドリの不等式)">
                <p><InlineMath math="f" /> が <InlineMath math="|z| \le R" /> の近傍で正則で、<InlineMath math="\displaystyle A = \max_{|z| = R}\mathrm{Re}\,f" /> とする。<InlineMath math="0 \le r < R" />、<InlineMath math="|z| \le r" /> で次が成り立つ。</p>
                <BlockMath math="|f(z) - f(0)| \le \frac{2r}{R - r}\,(A - \mathrm{Re}\,f(0))" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g = f - f(0)" />、<InlineMath math="B = A - \mathrm{Re}\,f(0)" /> とする。最大値原理より <InlineMath math="|z| < R" /> で <InlineMath math="\mathrm{Re}\,g \le B" /> である。<InlineMath math="g" /> が定数でなければ <InlineMath math="B > 0" /> で、<InlineMath math="\mathrm{Re}\,g < B" /> である。</p>
                <BlockMath math="h(\zeta) = \frac{g(R\zeta)}{2B - g(R\zeta)}" />
                <p>は <InlineMath math="\mathrm{Re}\,g < B" /> より <InlineMath math="\mathbb{D}" /> から <InlineMath math="\mathbb{D}" /> への正則写像で <InlineMath math="h(0) = 0" /> である。Theorem 6.1-1 より <InlineMath math="|h(\zeta)| \le |\zeta|" /> である。<InlineMath math="g = 2Bh/(1+h)" /> だから <InlineMath math="|g(z)| \le 2B(r/R)/(1 - r/R)" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">つまり、実部が上から抑えられているだけで、絶対値全体が抑えられます。</p>

            <ContentBox type="example" title="Example 6.1-2 (多項式の判定)">
                <p>整関数 <InlineMath math="f" /> が <InlineMath math="\mathrm{Re}\,f(z) \le C|z|^n" />（<InlineMath math="|z| \ge 1" />）を満たすとする。Theorem 6.1-3 で <InlineMath math="R = 2r" /> とすると <InlineMath math="|f(z)| \le C'r^n" /> となり、コーシーの評価より <InlineMath math="f" /> は <InlineMath math="n" /> 次以下の多項式である。</p>
            </ContentBox>
            <p className="leading-relaxed">この結果は、第7章のハダマールの定理に関連する形で再び現れます。右半平面への写像についても、同様の評価ができます。</p>

            <ContentBox type="example" title="Example 6.1-3 (実部が正の関数の係数)">
                <p><InlineMath math="\displaystyle p(z) = 1 + \sum_{n \ge 1} c_n z^n" /> が <InlineMath math="\mathbb{D}" /> で <InlineMath math="\mathrm{Re}\,p > 0" /> ならば、<InlineMath math="h = (p-1)/(p+1)" /> は <InlineMath math="\mathbb{D}" /> から <InlineMath math="\mathbb{D}" /> への写像で <InlineMath math="h(0) = 0" /> である。<InlineMath math="h'(0) = c_1/2" /> なので <InlineMath math="|c_1| \le 2" /> である。<InlineMath math="p = (1+z)/(1-z)" /> で等号が成り立つ。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="剛性と極値問題">
                <p>シュワルツの補題の等号条件は、「最も拡大する写像は一意に決まる」という剛性を表します。リーマンの写像定理の証明で、微分係数を最大にする関数が全射になったのも同じ原理です。複素解析の多くの極値問題は、この補題を適切な座標で適用することで解かれます。</p>
            </ContentBox>
            <p className="leading-relaxed">1つの不等式から、自己同型の決定や値の分布の評価が次々に得られました。次節では、この不等式に幾何学的な意味を与えます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>原点を固定する円板の正則写像は、距離を縮める（Theorem 6.1-1）。</li>
                    <li>円板の自己同型は回転と <InlineMath math="\varphi_a" /> の合成である（Theorem 6.1-2）。</li>
                    <li>実部の上界から、関数全体の上界が得られる（Theorem 6.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
