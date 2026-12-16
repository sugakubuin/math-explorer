import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BasicPropertiesOfGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §1.1 から §1.3 では、群の定義と例を見てきました。本節では、群の公理だけから導かれる基本的な性質を証明します。単位元と逆元の一意性、簡約法則、累乗の指数法則、演算表の性質はいずれも、以後の章で断りなく使う道具です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単位元と逆元の一意性</h2>

            <p>
                群の定義では「単位元が存在する」「逆元が存在する」とだけ述べ、それが一つしかないとは言っていませんでした。しかし実際には、どちらもただ一つに決まります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (単位元の一意性)">
                <p>モノイドの単位元はただ一つである。とくに群の単位元はただ一つである。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e, e'" /> がともに単位元であるとする。<InlineMath math="e'" /> が単位元であることから <InlineMath math="ee' = e" /> であり、<InlineMath math="e" /> が単位元であることから <InlineMath math="ee' = e'" /> である。よって <InlineMath math="e = ee' = e'" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                逆元についても同様の議論が成り立ちますが、ここでは結合律が本質的に使われます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (逆元の一意性)">
                <p>群の各元の逆元はただ一つである。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="b, c" /> がともに <InlineMath math="a" /> の逆元であるとする。<InlineMath math="ba = e" />、<InlineMath math="ac = e" /> と結合律を使うと</p>
                <BlockMath math="b = be = b(ac) = (ba)c = ec = c" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                一意性のおかげで、逆元を記号 <InlineMath math="a^{-1}" /> で表すことが正当化されます。また、ある元が逆元であることを示すには、候補を掛けて単位元になることを確かめれば十分です。
            </p>

            <ContentBox type="example" title="Example 1.4-1 (逆元の確認)">
                <p><InlineMath math="S_3" /> で <InlineMath math="(1\,2\,3)" /> の逆元を求める。<InlineMath math="(1\,2\,3)" /> は <InlineMath math="1 \mapsto 2 \mapsto 3 \mapsto 1" /> と動かすので、逆向きに動かす <InlineMath math="(1\,3\,2)" /> が候補である。<InlineMath math="(1\,2\,3)(1\,3\,2)" /> は <InlineMath math="1 \mapsto 3 \mapsto 1" />、<InlineMath math="2 \mapsto 1 \mapsto 2" />、<InlineMath math="3 \mapsto 2 \mapsto 3" /> より <InlineMath math="e" /> であり、<InlineMath math="(1\,3\,2)(1\,2\,3)" /> も <InlineMath math="1 \mapsto 2 \mapsto 1" />、<InlineMath math="2 \mapsto 3 \mapsto 2" />、<InlineMath math="3 \mapsto 1 \mapsto 3" /> より <InlineMath math="e" /> である。よって <InlineMath math="(1\,2\,3)^{-1} = (1\,3\,2)" /> である。</p>

            </ContentBox>

            <p>
                逆元の一意性を使うと、逆元の逆元や積の逆元が計算できます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-3 (逆元の性質)">
                <p>群 <InlineMath math="G" /> の元 <InlineMath math="a, b" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="(a^{-1})^{-1} = a" /></p>
                <p className="mt-2">(2) <InlineMath math="(ab)^{-1} = b^{-1}a^{-1}" /></p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="a^{-1}a = aa^{-1} = e" /> は、<InlineMath math="a" /> が <InlineMath math="a^{-1}" /> の逆元であることを意味する。逆元の一意性（Proposition 1.4-2）より <InlineMath math="(a^{-1})^{-1} = a" /> である。</p>
                <p className="mt-2">(2) 結合律を使うと</p>
                <BlockMath math="\begin{aligned} (ab)(b^{-1}a^{-1}) &= a(bb^{-1})a^{-1} \\ &= aea^{-1} = e, \\ (b^{-1}a^{-1})(ab) &= b^{-1}(a^{-1}a)b \\ &= b^{-1}eb = e \end{aligned}" />
                <p className="mt-2">である。よって <InlineMath math="b^{-1}a^{-1}" /> は <InlineMath math="ab" /> の逆元であり、Proposition 1.4-2 より <InlineMath math="(ab)^{-1} = b^{-1}a^{-1}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                (2) では順序が逆転することに注意してください。靴下をはいてから靴をはいたら、脱ぐときは靴から先に脱ぐ、というたとえがよく使われます。非可換群では、この順序の逆転が実際に必要です。
            </p>

            <ContentBox type="example" title="Example 1.4-2 (積の逆元で順序が逆転する例)">
                <p><InlineMath math="S_3" /> で <InlineMath math="a = (1\,2)" />、<InlineMath math="b = (1\,2\,3)" /> とする。<InlineMath math="ab" /> は <InlineMath math="1 \mapsto 2 \mapsto 1" />、<InlineMath math="2 \mapsto 3 \mapsto 3" />、<InlineMath math="3 \mapsto 1 \mapsto 2" /> より <InlineMath math="ab = (2\,3)" /> であり、互換は自分自身が逆元なので <InlineMath math="(ab)^{-1} = (2\,3)" /> である。</p>
                <p className="mt-2"><InlineMath math="a^{-1} = (1\,2)" />、<InlineMath math="b^{-1} = (1\,3\,2)" /> なので、<InlineMath math="b^{-1}a^{-1} = (1\,3\,2)(1\,2)" /> は <InlineMath math="1 \mapsto 2 \mapsto 1" />、<InlineMath math="2 \mapsto 1 \mapsto 3" />、<InlineMath math="3 \mapsto 3 \mapsto 2" /> より <InlineMath math="(2\,3)" /> であり、<InlineMath math="(ab)^{-1}" /> と一致する。</p>
                <p className="mt-2">一方 <InlineMath math="a^{-1}b^{-1} = (1\,2)(1\,3\,2)" /> は <InlineMath math="1 \mapsto 3 \mapsto 3" />、<InlineMath math="3 \mapsto 2 \mapsto 1" />、<InlineMath math="2 \mapsto 1 \mapsto 2" /> より <InlineMath math="(1\,3)" /> であり、<InlineMath math="(ab)^{-1}" /> とは異なる。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">簡約法則と方程式の解</h2>

            <p>
                数の計算では、<InlineMath math="2x = 2y" /> から両辺を <InlineMath math="2" /> で割って <InlineMath math="x = y" /> を導きます。群では、割り算の代わりに逆元を掛けることで同じ議論ができます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-4 (簡約法則)">
                <p>群 <InlineMath math="G" /> の元 <InlineMath math="a, b, c" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="ab = ac" /> ならば <InlineMath math="b = c" /> である（左簡約法則）。</p>
                <p className="mt-2">(2) <InlineMath math="ba = ca" /> ならば <InlineMath math="b = c" /> である（右簡約法則）。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="ab = ac" /> の両辺に左から <InlineMath math="a^{-1}" /> を掛けると、<InlineMath math="a^{-1}(ab) = a^{-1}(ac)" /> である。結合律より <InlineMath math="(a^{-1}a)b = (a^{-1}a)c" />、すなわち <InlineMath math="eb = ec" /> であり、<InlineMath math="b = c" /> を得る。</p>
                <p className="mt-2">(2) <InlineMath math="ba = ca" /> の両辺に右から <InlineMath math="a^{-1}" /> を掛けて、同様に <InlineMath math="b = c" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                簡約法則を使うと、群の中の 1 次方程式がいつでもただ一つの解をもつことがわかります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-5 (方程式の解の存在と一意性)">
                <p>群 <InlineMath math="G" /> の元 <InlineMath math="a, b" /> について、方程式 <InlineMath math="ax = b" /> はただ一つの解 <InlineMath math="x = a^{-1}b" /> をもち、方程式 <InlineMath math="ya = b" /> はただ一つの解 <InlineMath math="y = ba^{-1}" /> をもつ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x = a^{-1}b" /> とおくと <InlineMath math="ax = (aa^{-1})b = b" /> なので、これは解である。<InlineMath math="x'" /> も解なら <InlineMath math="ax = b = ax'" /> であり、左簡約法則（Proposition 1.4-4 (1)）より <InlineMath math="x = x'" /> である。<InlineMath math="ya = b" /> についても、<InlineMath math="y = ba^{-1}" /> が <InlineMath math="ya = b(a^{-1}a) = b" /> をみたすことと右簡約法則から同様に従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                非可換群では、左から掛ける方程式と右から掛ける方程式の解が異なることがあります。
            </p>

            <ContentBox type="example" title={<span>Example 1.4-3 (<InlineMath math="S_3" /> での方程式)</span>}>
                <p>(1) <InlineMath math="(1\,2)x = (1\,2\,3)" /> を解く。Proposition 1.4-5 より <InlineMath math="x = (1\,2)^{-1}(1\,2\,3) = (1\,2)(1\,2\,3)" /> であり、Example 1.4-2 で計算したとおり <InlineMath math="x = (2\,3)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="y(1\,2) = (1\,2\,3)" /> を解く。<InlineMath math="y = (1\,2\,3)(1\,2)^{-1} = (1\,2\,3)(1\,2)" /> であり、<InlineMath math="1 \mapsto 2 \mapsto 3" />、<InlineMath math="3 \mapsto 3 \mapsto 1" />、<InlineMath math="2 \mapsto 1 \mapsto 2" /> より <InlineMath math="y = (1\,3)" /> である。</p>
                <p className="mt-2"><InlineMath math="x \neq y" /> であり、方程式の解は掛ける側によって変わる。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.4-4 (モノイドでは簡約法則が成り立たない)">
                <p>(1) モノイド <InlineMath math="(\mathbb{Z}, \times)" /> では <InlineMath math="0 \cdot 2 = 0 \cdot 3" /> だが <InlineMath math="2 \neq 3" /> である。<InlineMath math="0" /> が逆元をもたないことが原因である。</p>
                <p className="mt-2">(2) 2 次正方行列のモノイドでは、<InlineMath math="A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}" />、<InlineMath math="B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}" />、<InlineMath math="O" /> を零行列とすると <InlineMath math="AB = O = AO" /> だが <InlineMath math="B \neq O" /> である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">累乗と指数法則</h2>

            <p>
                同じ元を何回も掛ける操作は頻繁に現れます。負の回数も含めて、累乗を正確に定義します。
            </p>

            <ContentBox type="definition" title="Definition 1.4-1 (累乗)">
                <p>群 <InlineMath math="G" /> の元 <InlineMath math="a" /> と整数 <InlineMath math="n" /> について、<b>累乗（power）</b> <InlineMath math="a^n" /> を次で定める。</p>
                <BlockMath math="\begin{aligned} a^0 &= e, \quad a^{n+1} = a^n a \ (n \geq 0), \\ a^{-n} &= (a^{-1})^n \ (n \geq 1) \end{aligned}" />
                <p className="mt-2">加法的記法では <InlineMath math="a^n" /> の代わりに <InlineMath math="na" /> と書き、<InlineMath math="a" /> の <InlineMath math="n" /> 倍という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 1.4-5 (累乗の計算)">
                <p>(1) <InlineMath math="S_3" /> で <InlineMath math="a = (1\,2\,3)" /> とする。Example 1.3-3 と同じ計算で <InlineMath math="a^2 = (1\,3\,2)" /> であり、<InlineMath math="a^3 = a^2 a = (1\,3\,2)(1\,2\,3) = e" /> である（Example 1.4-1）。また <InlineMath math="a^{-1} = (1\,3\,2)" />、<InlineMath math="a^{-2} = (a^{-1})^2 = (1\,2\,3)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="(\mathbb{Z}/5\mathbb{Z})^{\times}" /> で <InlineMath math="\overline{2}" /> の累乗を計算すると、<InlineMath math="2^2 = 4" />、<InlineMath math="2^3 = 8 \equiv 3" />、<InlineMath math="2^4 = 16 \equiv 1" /> より</p>
                <BlockMath math="\overline{2}^1 = \overline{2}, \quad \overline{2}^2 = \overline{4}, \quad \overline{2}^3 = \overline{3}, \quad \overline{2}^4 = \overline{1}" />
                <p className="mt-2">となり、以後この 4 個が順にくり返される。</p>
                <p className="mt-2">(3) <InlineMath math="(\mathbb{Z}, +)" /> では <InlineMath math="a" /> の <InlineMath math="n" /> 倍 <InlineMath math="na" /> は通常の積と一致する。たとえば <InlineMath math="3" /> の <InlineMath math="(-2)" /> 倍は <InlineMath math="(-3) + (-3) = -6" /> である。</p>

            </ContentBox>

            <p>
                数の累乗でおなじみの指数法則は、任意の群で成り立ちます。証明は場合分けが多くなりますが、定義から順に確かめていきます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-6 (指数法則)">
                <p>群 <InlineMath math="G" /> の元 <InlineMath math="a" /> と整数 <InlineMath math="m, n" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="a^m a^n = a^{m+n}" /></p>
                <p className="mt-2">(2) <InlineMath math="(a^m)^n = a^{mn}" /></p>
                <p className="mt-2">(3) <InlineMath math="(a^n)^{-1} = a^{-n}" /></p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="b = a^{-1}" /> とおく。</p>
                <p className="mt-2">段階 1（<InlineMath math="m, n \geq 0" /> での (1)）：<InlineMath math="n" /> についての帰納法で示す。<InlineMath math="n = 0" /> なら <InlineMath math="a^m e = a^m" /> である。<InlineMath math="n" /> で成り立つとすると、<InlineMath math="a^m a^{n+1} = a^m (a^n a) = (a^m a^n) a = a^{m+n} a = a^{m+n+1}" /> である。とくに <InlineMath math="a^{n+1} = a a^n" /> も成り立つ。</p>
                <p className="mt-2">段階 2（逆元との関係）：<InlineMath math="n \geq 0" /> について <InlineMath math="a^n b^n = b^n a^n = e" /> を帰納法で示す。<InlineMath math="n = 0" /> では <InlineMath math="ee = e" /> である。<InlineMath math="n" /> で成り立つとすると、段階 1 を <InlineMath math="a" /> と <InlineMath math="b" /> に使って</p>
                <BlockMath math="a^{n+1} b^{n+1} = (a^n a)(b b^n) = a^n (ab) b^n = a^n b^n = e" />
                <p className="mt-2">であり、同様に <InlineMath math="b^{n+1} a^{n+1} = (b^n b)(a a^n) = e" /> である。よって <InlineMath math="n \geq 0" /> で <InlineMath math="(a^n)^{-1} = b^n" /> である。また、定義と Proposition 1.4-3 (1) より、すべての整数 <InlineMath math="k" /> について <InlineMath math="b^k = a^{-k}" /> が成り立つ（<InlineMath math="k < 0" /> なら <InlineMath math="b^k = (b^{-1})^{-k} = a^{-k}" />）。</p>
                <p className="mt-2">段階 3（(1) の一般の場合）：<InlineMath math="m, n \leq 0" /> なら、段階 1 を <InlineMath math="b" /> に使って <InlineMath math="a^m a^n = b^{-m} b^{-n} = b^{-m-n} = a^{m+n}" /> である。<InlineMath math="m \geq 0 > n" /> で <InlineMath math="m + n \geq 0" /> なら、段階 1 より <InlineMath math="a^m = a^{m+n} a^{-n}" /> なので、段階 2 を使って</p>
                <BlockMath math="a^m a^n = a^{m+n} a^{-n} b^{-n} = a^{m+n}" />
                <p className="mt-2">である。<InlineMath math="m \geq 0 > n" /> で <InlineMath math="m + n < 0" /> なら、段階 1 を <InlineMath math="b" /> に使って <InlineMath math="a^n = b^{-n} = b^m b^{-(m+n)}" /> なので、<InlineMath math="a^m a^n = a^m b^m b^{-(m+n)} = b^{-(m+n)} = a^{m+n}" /> である。<InlineMath math="m < 0 \leq n" /> の場合も、<InlineMath math="m + n \geq 0" /> なら <InlineMath math="a^n = a^{-m} a^{m+n}" /> から <InlineMath math="a^m a^n = b^{-m} a^{-m} a^{m+n} = a^{m+n}" />、<InlineMath math="m + n < 0" /> なら <InlineMath math="a^m = b^{-m} = b^{-(m+n)} b^n" /> から <InlineMath math="a^m a^n = b^{-(m+n)} b^n a^n = a^{m+n}" /> となる。</p>
                <p className="mt-2">段階 4（(3)）：<InlineMath math="n \geq 0" /> では段階 2 より <InlineMath math="(a^n)^{-1} = b^n = a^{-n}" /> である。<InlineMath math="n < 0" /> では、<InlineMath math="a^n = b^{-n}" /> に段階 2 を <InlineMath math="b" /> について使い <InlineMath math="(a^n)^{-1} = (b^{-n})^{-1} = b^{n} = a^{-n}" /> である。ここで <InlineMath math="b^{-1} = a" /> を使った。</p>
                <p className="mt-2">段階 5（(2)）：<InlineMath math="n \geq 0" /> では <InlineMath math="n" /> についての帰納法と (1) により <InlineMath math="(a^m)^{n+1} = (a^m)^n a^m = a^{mn} a^m = a^{mn + m}" /> である。<InlineMath math="n < 0" /> では、定義と (3) より <InlineMath math="(a^m)^n = ((a^m)^{-1})^{-n} = (a^{-m})^{-n} = a^{(-m)(-n)} = a^{mn}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                アーベル群では、さらに積の累乗についての法則が成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-7 (アーベル群での積の累乗)">
                <p><InlineMath math="G" /> がアーベル群ならば、すべての <InlineMath math="a, b \in G" /> と整数 <InlineMath math="n" /> について</p>
                <BlockMath math="(ab)^n = a^n b^n" />
                <p className="mt-2">が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n \geq 0" /> のとき、<InlineMath math="n" /> についての帰納法で示す。<InlineMath math="n = 0" /> では両辺とも <InlineMath math="e" /> である。<InlineMath math="n" /> で成り立つとすると、<InlineMath math="G" /> の元はすべて可換なので <InlineMath math="b^n a = a b^n" /> であり、</p>
                <BlockMath math="\begin{aligned} (ab)^{n+1} &= (ab)^n (ab) = a^n b^n a b \\ &= a^n a b^n b = a^{n+1} b^{n+1} \end{aligned}" />
                <p className="mt-2">である。</p>
                <p className="mt-2"><InlineMath math="n < 0" /> のとき、Proposition 1.4-3 (2) と可換性より <InlineMath math="(ab)^{-1} = b^{-1}a^{-1} = a^{-1}b^{-1}" /> である。<InlineMath math="-n > 0" /> なので前半の結果を <InlineMath math="a^{-1}, b^{-1}" /> に使い、Proposition 1.4-6 を合わせると</p>
                <BlockMath math="(ab)^n = (a^{-1}b^{-1})^{-n} = (a^{-1})^{-n}(b^{-1})^{-n} = a^n b^n" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                可換性の仮定を外すと、この法則は成り立ちません。
            </p>

            <ContentBox type="example" title="Example 1.4-6 (非可換群での反例)">
                <p><InlineMath math="S_3" /> で <InlineMath math="a = (1\,2)" />、<InlineMath math="b = (1\,2\,3)" /> とする。Example 1.4-2 より <InlineMath math="ab = (2\,3)" /> なので <InlineMath math="(ab)^2 = e" /> である。一方 <InlineMath math="a^2 = e" />、<InlineMath math="b^2 = (1\,3\,2)" /> なので <InlineMath math="a^2 b^2 = (1\,3\,2) \neq e" /> である。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">演算表（乗積表）</h2>

            <p>
                元の個数が少ない有限群は、すべての積を表にまとめると全体像がつかめます。§1.2 ですでにいくつか書いた表に、正式な名前をつけます。
            </p>

            <ContentBox type="definition" title="Definition 1.4-2 (演算表)">
                <p>有限群 <InlineMath math="G" /> の元を並べ、行に <InlineMath math="a" />、列に <InlineMath math="b" /> をとった交点に積 <InlineMath math="ab" /> を書いた表を、<InlineMath math="G" /> の<b>演算表（Cayley table）</b>または<b>乗積表</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.4-7 (<InlineMath math="(\mathbb{Z}/5\mathbb{Z})^{\times}" /> の演算表)</span>}>
                <p><InlineMath math="5" /> を法として積を計算すると、たとえば <InlineMath math="2 \cdot 3 = 6 \equiv 1" />、<InlineMath math="3 \cdot 4 = 12 \equiv 2" />、<InlineMath math="4 \cdot 4 = 16 \equiv 1" /> であり、演算表は次のようになる（剰余類の上線は省略する）。</p>
                <BlockMath math="\begin{array}{c|cccc} \times & 1 & 2 & 3 & 4 \\ \hline 1 & 1 & 2 & 3 & 4 \\ 2 & 2 & 4 & 1 & 3 \\ 3 & 3 & 1 & 4 & 2 \\ 4 & 4 & 3 & 2 & 1 \end{array}" />
                <p className="mt-2">どの行にもどの列にも <InlineMath math="1, 2, 3, 4" /> が 1 回ずつ現れている。</p>

            </ContentBox>

            <p>
                この例で観察した性質は、すべての有限群で成り立ちます。
            </p>

            <ContentBox type="proposition" title="Proposition 1.4-8 (演算表はラテン方陣)">
                <p>有限群 <InlineMath math="G" /> の演算表の各行・各列には、<InlineMath math="G" /> のすべての元がちょうど 1 回ずつ現れる。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a" /> の行に並ぶのは、写像 <InlineMath math="L_a : G \to G" />、<InlineMath math="x \mapsto ax" /> の値である。左簡約法則（Proposition 1.4-4）より <InlineMath math="ax = ay" /> なら <InlineMath math="x = y" /> なので、<InlineMath math="L_a" /> は単射である。<InlineMath math="G" /> は有限集合なので、有限集合から自身への単射は全単射である。したがって <InlineMath math="a" /> の行には各元がちょうど 1 回ずつ現れる。列についても、<InlineMath math="x \mapsto xa" /> に右簡約法則を使って同様に示される。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この性質を使うと、演算表の一部から残りを決定できることがあります。位数 <InlineMath math="3" /> の群の構造を調べてみます。
            </p>

            <ContentBox type="example" title="Example 1.4-8 (位数 3 の群の演算表)">
                <p><InlineMath math="G = \{e, a, b\}" /> を位数 <InlineMath math="3" /> の群とする。<InlineMath math="ab" /> を決める。<InlineMath math="ab = a" /> なら左簡約法則で <InlineMath math="b = e" />、<InlineMath math="ab = b" /> なら右簡約法則で <InlineMath math="a = e" /> となり、どちらも矛盾する。よって <InlineMath math="ab = e" /> であり、同様に <InlineMath math="ba = e" /> である。<InlineMath math="a" /> の行には <InlineMath math="ae = a" />、<InlineMath math="ab = e" /> がすでにあるので、Proposition 1.4-8 より残りの <InlineMath math="a^2" /> は <InlineMath math="b" /> である。同様に <InlineMath math="b^2 = a" /> である。演算表は</p>
                <BlockMath math="\begin{array}{c|ccc} & e & a & b \\ \hline e & e & a & b \\ a & a & b & e \\ b & b & e & a \end{array}" />
                <p className="mt-2">の一通りに決まる。これは <InlineMath math="\mathbb{Z}/3\mathbb{Z}" /> の加法の表で <InlineMath math="\overline{0}, \overline{1}, \overline{2}" /> を <InlineMath math="e, a, b" /> と書いたものと同じである。</p>

            </ContentBox>

            <p>
                ラテン方陣であることは群の演算表の必要条件ですが、十分条件ではありません。
            </p>

            <ContentBox type="remark" title="ラテン方陣と群の演算表">
                <p>各行・各列に各記号が 1 回ずつ現れる正方形の表をラテン方陣といいます。群の演算表はラテン方陣ですが、逆にラテン方陣が群の演算表になるとは限りません。たとえば <InlineMath math="\{0, 1, 2\}" /> 上で <InlineMath math="x \ast y" /> を <InlineMath math="-x - y" /> を <InlineMath math="3" /> で割った余りと定めると、表はラテン方陣になりますが、<InlineMath math="(0 \ast 0) \ast 1 = 2" />、<InlineMath math="0 \ast (0 \ast 1) = 1" /> となり結合律をみたしません。結合律は表を眺めただけでは確かめにくい条件です。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「群の基本的な性質」の内容を、次にまとめます。次の第2章では「部分群」を学びます。
            </p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>群の単位元と各元の逆元はただ一つであり、<InlineMath math="(a^{-1})^{-1} = a" />、<InlineMath math="(ab)^{-1} = b^{-1}a^{-1}" /> が成り立つ。</li>
                    <li>簡約法則が成り立ち、方程式 <InlineMath math="ax = b" />、<InlineMath math="ya = b" /> はただ一つの解 <InlineMath math="x = a^{-1}b" />、<InlineMath math="y = ba^{-1}" /> をもつ。</li>
                    <li>累乗 <InlineMath math="a^n" />（<InlineMath math="n \in \mathbb{Z}" />）について指数法則 <InlineMath math="a^m a^n = a^{m+n}" />、<InlineMath math="(a^m)^n = a^{mn}" /> が成り立ち、アーベル群では <InlineMath math="(ab)^n = a^n b^n" /> も成り立つ。</li>
                    <li>有限群の演算表の各行・各列には各元がちょうど 1 回ずつ現れる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
